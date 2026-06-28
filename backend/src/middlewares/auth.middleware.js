const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');
const authService = require('../services/auth.service');
const { error } = require('../utils/response');

async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return error(res, 'Authentication required', 401);
    }

    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, jwtSecret);
    const user = await authService.getUserById(decoded.id);

    if (!user) {
      return error(res, 'User not found', 401);
    }

    req.user = user;
    next();
  } catch (err) {
    return error(res, 'Invalid or expired token', 401);
  }
}

function optionalAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next();
  }
  return authenticate(req, res, next);
}

module.exports = { authenticate, optionalAuth };
