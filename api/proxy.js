module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const target = req.query.url;
  if (!target) {
    return res.status(400).json({ error: 'Missing "url" query param' });
  }

  try {
    const upstream = await fetch(target, {
      headers: {
        'User-Agent': 'Touchline-FPL/1.0'
      }
    });
    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
