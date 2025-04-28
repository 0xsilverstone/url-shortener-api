require('dotenv').config();
const express = require('express');
const urlService = require('./urlService');
const { errorHandler, notFound, rateLimiter } = require('./middleware');
const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

app.use(express.json());
app.use(rateLimiter);

app.get('/', (req, res) => {
  res.json({ message: 'URL Shortener API' });
});

app.post('/shorten', (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const result = urlService.shortenUrl(url);
    res.json({
      shortUrl: `${BASE_URL}/${result.shortCode}`,
      shortCode: result.shortCode,
      originalUrl: result.originalUrl
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/stats', (req, res) => {
  const urls = urlService.getAllUrls();
  res.json(urls);
});

app.get('/:shortCode', (req, res) => {
  const { shortCode } = req.params;
  const urlData = urlService.getUrl(shortCode);
  
  if (!urlData) {
    return res.status(404).json({ error: 'URL not found' });
  }

  urlService.incrementClick(shortCode);
  res.redirect(urlData.originalUrl);
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});