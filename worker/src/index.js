/**
 * Vidya chat proxy: Cloudflare Worker using Cloudflare Workers AI
 *
 * Free to run within Cloudflare's daily Workers AI allowance, and no API key
 * is needed: the model runs on Cloudflare through the `AI` binding.
 *
 * Streams the reply to the browser as Server-Sent Events:
 *   data: {"type":"text","text":"..."}
 *   data: {"type":"error","message":"..."}
 *   data: [DONE]
 * If the AI fails (for example, the free daily allowance is used up), the site
 * automatically answers from its built-in knowledge base instead.
 */
import { SYSTEM_PROMPT } from "./prompt.js";

// Any Workers AI text-generation model works; change it in wrangler.toml (AI_MODEL).
const DEFAULT_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const MAX_MESSAGES = 20;
const MAX_USER_CHARS = 2000;
const MAX_ASSISTANT_CHARS = 8000;
const MAX_OUTPUT_TOKENS = 900;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(status, body, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

/** Validate and normalise the conversation sent by the browser. */
function cleanMessages(input) {
  if (!Array.isArray(input)) return null;
  const msgs = input
    .slice(-MAX_MESSAGES)
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, m.role === "user" ? MAX_USER_CHARS : MAX_ASSISTANT_CHARS),
    }));
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

/** Pull the text out of one Workers AI stream event (handles both event shapes). */
function deltaText(evt) {
  if (typeof evt.response === "string") return evt.response;
  const c = evt.choices && evt.choices[0];
  if (c && c.delta && typeof c.delta.content === "string") return c.delta.content;
  return "";
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const originOk = allowed.includes(origin);
    const cors = originOk ? corsHeaders(origin) : {};

    if (url.pathname === "/health") return json(200, { ok: true });

    if (request.method === "OPTIONS") {
      return new Response(null, { status: originOk ? 204 : 403, headers: cors });
    }
    if (url.pathname !== "/chat" || request.method !== "POST") {
      return json(404, { error: "not_found" }, cors);
    }
    if (!originOk) return json(403, { error: "origin_not_allowed" });
    if (!env.AI) return json(500, { error: "ai_binding_missing" }, cors);

    // Per-IP rate limit (Cloudflare Rate Limiting binding, see wrangler.toml).
    if (env.CHAT_LIMITER) {
      const key = request.headers.get("CF-Connecting-IP") || "anonymous";
      const { success } = await env.CHAT_LIMITER.limit({ key });
      if (!success) return json(429, { error: "rate_limited" }, cors);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json(400, { error: "invalid_json" }, cors);
    }
    const messages = cleanMessages(body && body.messages);
    if (!messages) return json(400, { error: "invalid_messages" }, cors);

    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const enc = new TextEncoder();
    const send = (obj) =>
      writer.write(enc.encode(`data: ${typeof obj === "string" ? obj : JSON.stringify(obj)}\n\n`));

    ctx.waitUntil(
      (async () => {
        try {
          const aiStream = await env.AI.run(env.AI_MODEL || DEFAULT_MODEL, {
            messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
            stream: true,
            max_tokens: MAX_OUTPUT_TOKENS,
            temperature: 0.4,
          });

          // Workers AI streams SSE lines: data: {"response":"..."} ... data: [DONE]
          const reader = aiStream.getReader();
          const dec = new TextDecoder();
          let buf = "";
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            const lines = buf.split("\n");
            buf = lines.pop();
            for (const line of lines) {
              if (!line.startsWith("data:")) continue;
              const data = line.slice(5).trim();
              if (!data || data === "[DONE]") continue;
              let evt;
              try {
                evt = JSON.parse(data);
              } catch {
                continue;
              }
              const text = deltaText(evt);
              if (text) await send({ type: "text", text });
            }
          }
        } catch (err) {
          // e.g. the free daily allowance is used up: the site falls back to its knowledge base.
          console.error("workers-ai error", err && err.message);
          await send({ type: "error", message: "ai_unavailable" });
        } finally {
          await send("[DONE]");
          await writer.close();
        }
      })(),
    );

    return new Response(readable, {
      headers: {
        ...cors,
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Content-Type-Options": "nosniff",
      },
    });
  },
};
