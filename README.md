# ∀ OMNIAFORE — Smart FAQ Chatbot

Multi-industry Smart FAQ Chatbot featuring a live Knowledge Base editor, optional **Gemini 3.5 Flash-Lite** (`gemini-3.5-flash-lite`, configurable via `GEMINI_MODEL` to `gemini-3.8-flash`) serverless API proxy on Vercel, instant offline semantic fallback (works on GitHub Pages with $0 cost), and Google Sheets lead capture.

## Features
- **3 Industry Presets:** Switch live between *OMNIAFORE Studio*, *School Admissions*, and *Online Store*.
- **Train Bot Live:** Add custom Q&A pairs right inside the UI and test them immediately.
- **Hybrid AI + Zero-Downtime Fallback:** Uses `/api/chat` with `GEMINI_API_KEY` on Vercel when configured, and falls back seamlessly to a fast built-in keyword/semantic matcher so the demo never breaks.
- **Inline Lead Capture:** Collects visitor name and email/WhatsApp and optionally posts straight to Google Sheets.

## Deploy Option 1: Vercel (Full Gemini AI Mode — Free)
1. Push this folder to `https://github.com/Omniafore/ai-faq-chatbot`.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add an Environment Variable named `GEMINI_API_KEY` (get a free key at Google AI Studio) and click **Deploy**.

## Deploy Option 2: GitHub Pages (Instant Zero-API Mode — Free)
1. Push this folder to `https://github.com/Omniafore/ai-faq-chatbot`.
2. Open **Settings → Pages** and deploy from `main` / `/ (root)`.
3. The chatbot runs live immediately at `https://omniafore.github.io/ai-faq-chatbot/` using the built-in smart matcher.
