# URL Shortener API

A simple URL shortening service built with Node.js and Express.

## Features

- Shorten long URLs
- Redirect to original URLs  
- Click tracking
- Persistent storage
- Stats endpoint

## Installation

```bash
npm install
```

## Usage

Start the server:
```bash
npm start
```

Development mode:
```bash
npm run dev
```

## API Endpoints

### POST /shorten
Shorten a URL

**Request:**
```json
{
  "url": "https://example.com/very/long/url"
}
```

**Response:**
```json
{
  "shortUrl": "http://localhost:3000/abc123",
  "shortCode": "abc123", 
  "originalUrl": "https://example.com/very/long/url"
}
```

### GET /:shortCode
Redirect to the original URL

### GET /stats
Get all shortened URLs with stats

## License

MIT