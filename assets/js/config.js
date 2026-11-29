/*
 * Site configuration: the only file you need to edit before going live.
 * ------------------------------------------------------------------
 * 1. WEB3FORMS_KEY: free key from https://web3forms.com (enter the inbox
 *    that should receive enquiries; the key arrives by email).
 * 2. CHAT_ENDPOINT: the URL of your deployed Cloudflare Worker
 *    (see worker/README.md), e.g. "https://sv-counsellor.<you>.workers.dev/chat".
 *    Leave empty and the chat widget will offer WhatsApp / booking instead.
 */
window.SV_CONFIG = {
  WEB3FORMS_KEY: "f0e312df-6825-44fd-8e85-4c63ee005f22",
  CHAT_ENDPOINT: "",

  brand: "Saraswati Vidyapeeth",
  phoneDisplay: "+91 85109 60901",
  phoneE164: "+918510960901",
  whatsapp: "918510960901",
  email: "info@saraswatividyapeeth.in",
  assistantName: "Vidya",
};
