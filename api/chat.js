export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured' });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

  try {
    const { question, businessName, entries } = req.body || {};
    if (!question || !Array.isArray(entries)) {
      return res.status(400).json({ error: 'Invalid request payload' });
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

    const response = await fetch(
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

    const data = await response.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!answer) {
      return res.status(502).json({ error: 'Empty AI response' });
    }
    return res.status(200).json({ answer, model });
  } catch (err) {
    return res.status(500).json({ error: 'Server error' });
  }
}
