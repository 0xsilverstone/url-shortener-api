const shortid = require('shortid');
const validUrl = require('valid-url');
const Storage = require('./storage');

class UrlService {
  constructor() {
    this.storage = new Storage();
    this.urls = new Map();
    this.loadUrls();
  }

  loadUrls() {
    const data = this.storage.load();
    Object.entries(data).forEach(([shortCode, urlData]) => {
      this.urls.set(shortCode, urlData);
    });
  }

  saveUrls() {
    const data = Object.fromEntries(this.urls);
    this.storage.save(data);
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
    this.saveUrls();
    return urlData;
  }

  getUrl(shortCode) {
    return this.urls.get(shortCode);
  }

  incrementClick(shortCode) {
    const urlData = this.urls.get(shortCode);
    if (urlData) {
      urlData.clicks++;
      this.saveUrls();
    }
    return urlData;
  }

  getAllUrls() {
    return Array.from(this.urls.values());
  }
}

module.exports = new UrlService();