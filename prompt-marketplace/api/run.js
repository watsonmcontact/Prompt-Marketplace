export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { model, prompt } = req.body;

  if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // Basic rate limiting — max 500 chars per prompt to control costs
  if (prompt.length > 2000) {
    return res.status(400).json({ error: 'Prompt too long. Max 2000 characters.' });
  }

  const allowedModels = [
    'claude-sonnet-4-20250514',
    'claude-haiku-4-5-20251001',
    'claude-opus-4-20250514'
  ];

  const selectedModel = allowedModels.includes(model)
    ? model
    : 'claude-sonnet-4-20250514';

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: selectedModel,
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt.trim() }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'API error' });
    }

    return res.status(200).json({
      text: data.content?.[0]?.text || '',
      usage: data.usage || {}
    });

  } catch (err) {
    console.error('API route error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
