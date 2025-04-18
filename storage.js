const fs = require('fs');
const path = require('path');

class Storage {
  constructor(filename = 'urls.json') {
    this.filename = path.join(__dirname, filename);
    this.ensureFileExists();
  }

  ensureFileExists() {
    if (!fs.existsSync(this.filename)) {
      fs.writeFileSync(this.filename, JSON.stringify({}));
    }
  }

  load() {
    try {
      const data = fs.readFileSync(this.filename, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading data:', error);
      return {};
    }
  }

  save(data) {
    try {
      fs.writeFileSync(this.filename, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }
}

module.exports = Storage;