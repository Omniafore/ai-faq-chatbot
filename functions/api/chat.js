// Cloudflare Pages Function — POST /api/chat
export async function onRequestPost({ request, env }) {
  const headers = { 'Content-Type': 'application/json' };
  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'GEMINI_API_KEY not configured in Cloudflare Pages' }), { status: 503, headers });
  }

  const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  try {
    const { question, businessName, entries } = await request.json();
    if (!question || !Array.isArray(entries)) {
      return new Response(JSON.stringify({ error: 'Invalid request payload' }), { status: 400, headers });
    }

    const kbText = entries
      .map((e, i) => `${i + 1}. [${e.topic}] Q: ${e.question}\nA: ${e.answer}`)
      .join('\n\n');

    const prompt = [
      `You are the official Smart FAQ Assistant for ${businessName || 'this business'}.`,
      'Answer the user question concisely (2-3 crisp sentences) using ONLY the Knowledge Base below.',
      'If the answer is not in the Knowledge Base, politely say you can connect them with the team via the Talk to Team button.',
      '',
      'KNOWLEDGE BASE:',
      kbText,
      '',
      `USER QUESTION: ${question}`
    ].join('\n');

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 220 }
        })
      }
    );

    const data = await res.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!answer) {
      return new Response(JSON.stringify({ error: 'Empty AI response' }), { status: 502, headers });
    }
    return new Response(JSON.stringify({ answer, model }), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500, headers });
  }
}
