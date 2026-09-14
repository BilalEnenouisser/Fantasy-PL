const path = require('path');
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());

// Serve static frontend files
const frontendDir = path.join(__dirname, '..', 'Fantasy-PL');
app.use(express.static(frontendDir));

// FPL CORS Proxy endpoint
app.get('/proxy', async (req, res) => {
  const target = req.query.url;
  if (!target) {
    return res.status(400).json({ error: 'Missing "url" query param' });
  }
  try {
    const upstream = await fetch(target);
    const data = await upstream.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Default route fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDir, 'index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 Touchline FPL App is running at: http://localhost:${PORT}`);
  console.log(`📡 CORS Proxy is live at: http://localhost:${PORT}/proxy?url=`);
  console.log(`====================================================`);
});

