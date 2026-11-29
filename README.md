<div align="center">

<a href="https://omniafore.github.io/Portfolio/">
  <img src="./assets/banner.svg" alt="OMNIAFORE — Smart FAQ Chatbot" width="100%" />
</a>

<br /><br />

<p>
  <img src="https://img.shields.io/badge/Gemini_3.5_Flash--Lite-2563EB?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini 3.5 Flash-Lite" />
  <img src="https://img.shields.io/badge/Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white" alt="Vercel Serverless" />
  <img src="https://img.shields.io/badge/Zero--Downtime_Fallback-059669?style=for-the-badge" alt="Zero-Downtime Fallback" />
  <img src="https://img.shields.io/badge/Light_%26_Dark_Mode-05070A?style=for-the-badge" alt="Light and Dark Mode" />
</p>

<p>
  <em>Instant, grounded customer answers for any business—with live FAQ training and zero-downtime fallback.</em>
</p>

</div>

---

### Overview

**OMNIAFORE Smart FAQ Chatbot** is a production-ready, multi-industry AI support assistant built by [OMNIAFORE](https://omniafore.github.io/Portfolio/). It pairs a fast **Gemini 3.5 Flash-Lite** (`gemini-3.5-flash-lite`) serverless proxy on Vercel with a built-in client-side semantic/keyword matcher—so the live demo answers accurately 24/7 even without an active API key or during rate limits.

---

### Key Capabilities

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Multi-Industry Demo Switcher</strong><br />
      Switch live between <em>OMNIAFORE Studio</em>, <em>School Admissions</em>, and <em>Online Store</em> knowledge bases in one click.
    </td>
    <td width="50%" valign="top">
      <strong>Train the Bot Live</strong><br />
      Inspect active FAQ entries in the side panel, add a custom Question &amp; Answer live, and test it immediately.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Hybrid AI + Offline Matcher</strong><br />
      Calls <code>/api/chat</code> (Gemini 3.5 Flash-Lite) on Vercel when configured, with automatic browser-side fallback on GitHub Pages.
    </td>
    <td width="50%" valign="top">
      <strong>Inline Lead Capture &amp; Sheets Sync</strong><br />
      Automatically offers a <em>Request a Callback</em> card when a query needs human help, posting leads straight to Google Sheets.
    </td>
  </tr>
</table>

---

### Repository Structure

```text
ai-faq-chatbot/
├── index.html            # Complete frontend app (chat console, KB trainer, hybrid engine)
├── functions/
│   └── api/
│       └── chat.js       # Cloudflare Pages Function (Gemini 3.5 Flash-Lite proxy)
├── assets/
│   └── banner.svg        # Repository hero banner
├── knowledge-base.json   # Editable FAQ dataset template
└── README.md
```

---

### Environment Variables (Cloudflare Pages)

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | Yes *(for AI mode)* | — | Google AI Studio API key (kept 100% server-side) |
| `GEMINI_MODEL` | Optional | `gemini-3.5-flash-lite` | Override with `gemini-3.8-flash` for deeper reasoning |

---

### API Endpoint (`POST /api/chat`)

```json
{
  "question": "How fast can you launch a website?",
  "businessName": "OMNIAFORE Studio",
  "entries": [
    { "topic": "Turnaround", "question": "...", "answer": "..." }
  ]
}
```

---

<div align="center">

Built by **[∀ OMNIAFORE](https://omniafore.github.io/Portfolio/)** &nbsp;·&nbsp; **[omniafore@gmail.com](mailto:omniafore@gmail.com)** &nbsp;·&nbsp; **[@Omniafore](https://github.com/Omniafore)**

</div>
