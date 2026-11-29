# Saraswati Vidyapeeth website

A static, multi-page site for GitHub Pages, with:

- 11 pages: Home, About (with founder), Services, Study Abroad, Scholarships, Resources, FAQ, Contact, Privacy, Terms and 404
- 5 forms that deliver to your inbox through **Web3Forms**: quick call-back, a 3-step session booking, a 3-step scholarship eligibility check, a study-abroad enquiry and a newsletter
- **Vidya**, a free admissions chatbot: a built-in knowledge base of about 50 topics, plus optional free AI through Cloudflare Workers AI

No build step. Plain HTML, CSS and JavaScript.

```
index.html … 404.html     pages
assets/css/styles.css     design system
assets/css/chat.css       chatbot styles
assets/js/config.js       ← the only file you must edit
assets/js/site.js         header, footer, menu, animation, forms
assets/js/chat.js         chatbot widget
assets/js/kb.js           chatbot knowledge base (edit answers here)
worker/                   Cloudflare Worker (free Workers AI chat)
```

---

## 1. Turn on the forms (5 minutes)

1. Go to <https://web3forms.com>, enter the inbox that should receive enquiries, and copy the access key they email you.
2. In `assets/js/config.js`, set `WEB3FORMS_KEY: "your-key"`.

Until the key is set, forms show visitors your phone/WhatsApp number instead of failing silently.

## 2. The chatbot: free, in two layers

**Layer 1: built-in knowledge base (works immediately, no setup).**
`assets/js/kb.js` answers about 50 common topics: streams, careers, JEE, NEET, CUET, CLAT, design and management exams, study abroad, tests, SOPs, visas, scholarships, loans, exam stress and our services. It understands simple Hinglish (for example "10th ke baad kya karu", "videsh me padhai"). Anything it can't answer gets a polite hand-off to a counsellor, with booking and WhatsApp buttons. To add or edit answers, open `kb.js` and copy an existing entry.

**Layer 2 (optional): free AI with Cloudflare Workers AI.**
It answers open-ended questions in natural language. There's no API key and no card: it runs within Cloudflare's free daily Workers AI allowance. If the allowance runs out or the AI is unavailable, the chat automatically answers from the knowledge base instead.

```bash
cd worker
npm install
npx wrangler login
npx wrangler deploy
```

`wrangler deploy` prints a URL like `https://sv-counsellor.<your-subdomain>.workers.dev`.

1. In `assets/js/config.js`, set `CHAT_ENDPOINT: "https://sv-counsellor.<your-subdomain>.workers.dev/chat"`.
2. In `worker/wrangler.toml`, make sure `ALLOWED_ORIGINS` lists every address the site is served from (your custom domain, and `https://<username>.github.io` if you use that), then run `npx wrangler deploy` again.

How it works:
- The model is set by `AI_MODEL` in `wrangler.toml` (default: Llama 3.3 70B). A smaller model such as `@cf/meta/llama-3.1-8b-instruct` stretches the free allowance further. If Cloudflare retires a model, pick another from the [Workers AI model list](https://developers.cloudflare.com/workers-ai/models/).
- Each visitor is limited to 20 messages per minute by IP, and only the last 20 messages of history are sent.
- Only your listed websites can call the Worker (CORS origin check).
- Vidya's behaviour is defined in `worker/src/prompt.js`. It's told never to invent dates, cut-offs or fees, never to promise admission, to hand off to counsellors, and to share the Tele-MANAS helpline (14416) if a student is in distress. Messages that suggest distress are always answered by the knowledge base, so the helpline response is guaranteed.
- Check your usage in the Cloudflare dashboard under **Workers AI**. The free plan stops at the daily allowance rather than charging you.
- Note: `package.json` asks for the latest `wrangler`. Commit the `package-lock.json` that `npm install` creates, so versions stay pinned.

## 3. Publish on GitHub Pages

```bash
cd saraswati-vidyapeeth-web
git init && git add . && git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<you>/saraswati-vidyapeeth-web.git
git push -u origin main
```

Then in GitHub, go to **Settings → Pages → Source: Deploy from a branch → `main` / root**.

**Custom domain:** in **Settings → Pages → Custom domain**, enter `www.saraswatividyapeeth.in`, then update the domain's DNS as GitHub instructs. This replaces the current site, so do it only when you're ready to switch. The `404.html` page assumes the site is served from the domain root.

## 4. Before launch: replace placeholders

| What | Where |
|---|---|
| Founder photo | `about.html` and `index.html`: replace the "SV" placeholder with `<img src="assets/img/founder.jpg" alt="…">` |
| Founder name and note | `about.html` (`#founder`). The current note paraphrases your existing "What we believe" copy |
| "Now guiding 2026–27 admissions" badge | `index.html` hero. Edit if needed |
| Privacy policy and terms | Starting templates; have them reviewed by a legal professional |
| Testimonials and statistics | Deliberately not included. Add real ones only, with permission |

## Run locally

```bash
python3 -m http.server 5510
```

Then open <http://localhost:5510>. `http://localhost:5510` is already in the Worker's allowed origins, so you can test the live chat locally.
