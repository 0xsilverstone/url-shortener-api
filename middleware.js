const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  
  res.status(500).json({ error: 'Internal server error' });
};

const notFound = (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
};

const rateLimiter = (req, res, next) => {
  next();
};

module.exports = {
  errorHandler,
  notFound,
  rateLimiter
};