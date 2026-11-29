/* Vidya: AI counselling assistant widget (streams from the Cloudflare Worker) */
(function () {
  "use strict";
  var C = window.SV_CONFIG || {};
  var NAME = C.assistantName || "Vidya";
  var STORE = "sv-chat-v1";
  var MAX_HISTORY = 20;
  var MAX_INPUT = 1200;

  var SUGGESTIONS = [
    "Which stream should I choose after Class 10?",
    "How do I plan for studying abroad?",
    "What scholarships can I apply for?",
    "I'm stressed about entrance exams",
    "Engineering vs. design: how do I decide?",
  ];

  var I = {
    spark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8Z"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13"/></svg>',
    reset: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5v3h3"/></svg>',
    send: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 10h13M11 4.5 16.5 10 11 15.5"/></svg>',
  };

  /* ---------- DOM ---------- */
  var launcher = document.createElement("button");
  launcher.className = "svc-chat-launcher";
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.innerHTML = '<span class="orb">' + I.spark + '</span><span class="txt">Ask ' + NAME + "<small>Admissions guide</small></span>";

  var panel = document.createElement("section");
  panel.className = "svc-chat";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-label", "Chat with " + NAME + ", admissions guide");
  panel.innerHTML =
    "<header>" +
    '<div class="avatar" aria-hidden="true">V</div>' +
    '<div class="t"><strong>' + NAME + '</strong><span><i></i>Admissions guide · replies instantly</span></div>' +
    '<button type="button" data-reset aria-label="Start a new conversation" title="New conversation">' + I.reset + "</button>" +
    '<button type="button" data-close aria-label="Close chat">' + I.close + "</button>" +
    "</header>" +
    '<div class="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<div class="suggest" role="group" aria-label="Suggested questions"></div>' +
    '<form><label for="svc-input" class="hp">Your message</label>' +
    '<textarea id="svc-input" rows="1" maxlength="' + MAX_INPUT + '" placeholder="Ask Vidya anything…"></textarea>' +
    '<button type="submit" aria-label="Send">' + I.send + "</button></form>" +
    '<div class="fine">' + NAME + ' gives general guidance and can make mistakes. Check key dates on official sites. <a href="contact.html">Talk to a counsellor</a></div>';

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  var log = panel.querySelector(".log");
  var suggest = panel.querySelector(".suggest");
  var form = panel.querySelector("form");
  var input = panel.querySelector("textarea");
  var sendBtn = form.querySelector("button");

  /* ---------- State ---------- */
  var history = [];
  try { history = JSON.parse(sessionStorage.getItem(STORE) || "[]"); } catch (e) { history = []; }
  var busy = false;
  var controller = null;
  var cancelled = false;

  function save() {
    try { sessionStorage.setItem(STORE, JSON.stringify(history.slice(-MAX_HISTORY))); } catch (e) {}
  }

  /* ---------- Rendering ---------- */
  function esc(s) {
    return s.replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function inline(s) {
    s = esc(s);
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, "$1<em>$2</em>");
    s = s.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:)[^)\s]+|[a-z0-9-]+\.html(?:[?#][^)\s]*)?)\)/gi, function (_, t, u) {
      var ext = /^https?:/i.test(u);
      return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noopener nofollow"' : "") + ">" + t + "</a>";
    });
    return s;
  }
  function md(text) {
    var lines = text.replace(/\r/g, "").split("\n");
    var out = [], list = null, para = [];
    function flushPara() { if (para.length) { out.push("<p>" + inline(para.join(" ")) + "</p>"); para = []; } }
    function flushList() { if (list) { out.push("<" + list.t + ">" + list.items.map(function (i) { return "<li>" + inline(i) + "</li>"; }).join("") + "</" + list.t + ">"); list = null; } }
    lines.forEach(function (ln) {
      var m;
      if (/^\s*$/.test(ln)) { flushPara(); flushList(); return; }
      if ((m = ln.match(/^\s*#{1,6}\s+(.*)/))) { flushPara(); flushList(); out.push("<h4>" + inline(m[1]) + "</h4>"); return; }
      if ((m = ln.match(/^\s*[-*•]\s+(.*)/))) { flushPara(); if (!list || list.t !== "ul") { flushList(); list = { t: "ul", items: [] }; } list.items.push(m[1]); return; }
      if ((m = ln.match(/^\s*\d+[.)]\s+(.*)/))) { flushPara(); if (!list || list.t !== "ol") { flushList(); list = { t: "ol", items: [] }; } list.items.push(m[1]); return; }
      flushList(); para.push(ln.trim());
    });
    flushPara(); flushList();
    return out.join("");
  }

  function actionsHTML() {
    return '<div class="actions"><a href="contact.html">Book a counselling call</a>' +
      '<a href="https://wa.me/' + C.whatsapp + '" target="_blank" rel="noopener">WhatsApp a counsellor</a></div>';
  }

  function addMsg(role, text, opts) {
    opts = opts || {};
    var el = document.createElement("div");
    el.className = "msg " + (role === "user" ? "user" : "bot") + (opts.error ? " err" : "");
    if (role === "user") el.textContent = text;
    else el.innerHTML = md(text) + (opts.actions ? actionsHTML() : "");
    if (opts.follow && opts.follow.length) {
      var f = document.createElement("div");
      f.className = "follow";
      opts.follow.forEach(function (q) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = q;
        b.addEventListener("click", function () { send(q); });
        f.appendChild(b);
      });
      el.appendChild(f);
    }
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function welcome() {
    addMsg("assistant",
      "Namaste, I'm **" + NAME + "**, Saraswati Vidyapeeth's virtual admissions guide.\n\n" +
      "Ask me anything about choosing a stream or career, entrance exams, university admissions in India or abroad, or scholarships. You can write in English or Hindi.",
      { actions: true });
  }

  function renderSuggestions() {
    suggest.innerHTML = "";
    if (history.length) { suggest.style.display = "none"; return; }
    suggest.style.display = "";
    SUGGESTIONS.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = s;
      b.addEventListener("click", function () { send(s); });
      suggest.appendChild(b);
    });
  }

  function renderAll() {
    log.innerHTML = "";
    welcome();
    history.forEach(function (m) { addMsg(m.role, m.content); });
    renderSuggestions();
  }

  /* ---------- Open / close ---------- */
  var rendered = false;
  function open() {
    if (!rendered) { renderAll(); rendered = true; }
    document.body.classList.add("chat-open");
    launcher.setAttribute("aria-expanded", "true");
    setTimeout(function () { input.focus(); }, 250);
  }
  function close() {
    document.body.classList.remove("chat-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }
  launcher.addEventListener("click", open);
  panel.querySelector("[data-close]").addEventListener("click", close);
  panel.querySelector("[data-reset]").addEventListener("click", function () {
    if (controller) { cancelled = true; controller.abort(); }
    history = []; save(); renderAll(); input.focus();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("chat-open")) close();
  });
  document.querySelectorAll("[data-open-chat]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      open();
      var q = el.getAttribute("data-open-chat");
      if (q) send(q);
    });
  });

  /* ---------- Input ---------- */
  function autosize() {
    input.style.height = "";
    if (!input.value) return;
    input.style.height = Math.min(input.scrollHeight + 2, 140) + "px";
  }
  input.addEventListener("input", autosize);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit")); }
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    send(input.value);
  });

  function setBusy(b) {
    busy = b;
    sendBtn.disabled = b;
    input.setAttribute("aria-busy", String(b));
  }

  /* ---------- Send ---------- */
  function send(raw) {
    var text = (raw || "").trim().slice(0, MAX_INPUT);
    if (!text || busy) return;
    input.value = ""; autosize();
    suggest.style.display = "none";
    addMsg("user", text);
    history.push({ role: "user", content: text });
    save();

    // Knowledge base: used when no AI endpoint is set, and always for safety-critical messages.
    var kb = window.SV_KB;
    if (!C.CHAT_ENDPOINT || (kb && kb.isDistress(text))) {
      kbReply(text);
      return;
    }

    setBusy(true);
    var bubble = addMsg("assistant", "");
    bubble.innerHTML = '<span class="typing" aria-label="' + NAME + ' is typing"><i></i><i></i><i></i></span>';
    var acc = "";
    controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 90000);

    fetch(C.CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) }),
      signal: controller.signal,
    })
      .then(function (res) {
        if (res.status === 429) throw new Error("rate");
        if (!res.ok || !res.body) throw new Error("http");
        var reader = res.body.getReader();
        var dec = new TextDecoder();
        var buf = "";
        function pump() {
          return reader.read().then(function (r) {
            if (r.done) return;
            buf += dec.decode(r.value, { stream: true });
            var parts = buf.split("\n\n");
            buf = parts.pop();
            parts.forEach(function (chunk) {
              chunk.split("\n").forEach(function (line) {
                if (line.indexOf("data:") !== 0) return;
                var data = line.slice(5).trim();
                if (!data || data === "[DONE]") return;
                var ev;
                try { ev = JSON.parse(data); } catch (_) { return; }
                if (ev.type === "text") {
                  acc += ev.text;
                  bubble.innerHTML = md(acc);
                  log.scrollTop = log.scrollHeight;
                } else if (ev.type === "error") {
                  throw new Error(ev.message || "stream");
                }
              });
            });
            return pump();
          });
        }
        return pump();
      })
      .then(function () {
        if (!acc.trim()) throw new Error("empty");
        history.push({ role: "assistant", content: acc });
        save();
      })
      .catch(function (err) {
        if (cancelled) { cancelled = false; return; }
        if (acc.trim()) {
          // keep the partial answer
          history.push({ role: "assistant", content: acc });
          save();
        } else {
          // AI unavailable (free quota used up, offline, rate-limited): answer from the knowledge base.
          bubble.remove();
          kbAnswer(text);
        }
      })
      .finally(function () {
        clearTimeout(timeout);
        controller = null;
        setBusy(false);
      });
  }

  /* ---------- Knowledge-base replies ---------- */
  function kbAnswer(text) {
    var kb = window.SV_KB;
    var r = kb
      ? kb.answer(text)
      : { text: "Our counsellors would love to help with this personally. Reach us on WhatsApp or book a call.", handoff: true, follow: [] };
    addMsg("assistant", r.text, { actions: r.handoff, follow: r.follow });
    history.push({ role: "assistant", content: r.text });
    save();
  }

  function kbReply(text) {
    setBusy(true);
    var bubble = addMsg("assistant", "");
    bubble.innerHTML = '<span class="typing" aria-label="' + NAME + ' is typing"><i></i><i></i><i></i></span>';
    setTimeout(function () {
      bubble.remove();
      kbAnswer(text);
      setBusy(false);
    }, 450 + Math.random() * 350);
  }
})();
