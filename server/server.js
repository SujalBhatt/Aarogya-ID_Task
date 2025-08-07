const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const PORT = 4000;

app.use(cors());

app.get('/api/documents', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./mock-data.json', 'utf-8'));
  res.json(data.map(({ extractedData, ...rest }) => rest));
});

app.get('/api/documents/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync('./mock-data.json', 'utf-8'));
  const doc = data.find(d => d.id === req.params.id);
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc.extractedData);
});

app.listen(PORT, () => console.log(`Mock API running on http://localhost:${PORT}`));