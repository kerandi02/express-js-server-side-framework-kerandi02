// middleware/auth.js
const { AuthError } = require('../errors/customErrors');

const requireApiKey = (req, res, next) => {
  const provided = req.header('x-api-key') || req.query.api_key || null;
  const expected = process.env.API_KEY || 'changeme';

  if (!provided) {
    throw new AuthError('API key required (x-api-key header)');
  }
  if (provided !== expected) {
    throw new AuthError('Invalid API key');
  }
  next();
};

module.exports = { requireApiKey };
