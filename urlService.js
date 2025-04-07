const shortid = require('shortid');
const validUrl = require('valid-url');

class UrlService {
  constructor() {
    this.urls = new Map();
  }

  shortenUrl(originalUrl) {
    if (!validUrl.isUri(originalUrl)) {
      throw new Error('Invalid URL');
    }

    const shortCode = shortid.generate();
    const urlData = {
      originalUrl,
      shortCode,
      createdAt: new Date(),
      clicks: 0
    };

    this.urls.set(shortCode, urlData);
    return urlData;
  }

  getUrl(shortCode) {
    return this.urls.get(shortCode);
  }

  incrementClick(shortCode) {
    const urlData = this.urls.get(shortCode);
    if (urlData) {
      urlData.clicks++;
    }
    return urlData;
  }

  getAllUrls() {
    return Array.from(this.urls.values());
  }
}

module.exports = new UrlService();