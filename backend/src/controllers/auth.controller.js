const authService = require('../services/auth.service');
const { success, error } = require('../utils/response');
const { validateRegister, validateLogin } = require('../utils/validators');

async function register(req, res, next) {
  try {
    const validationErrors = validateRegister(req.body);
    if (validationErrors.length) {
      return error(res, 'Validation failed', 400, validationErrors);
    }

    const result = await authService.register(req.body);
    return success(res, result, 'Registration successful', 201);
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const validationErrors = validateLogin(req.body);
    if (validationErrors.length) {
      return error(res, 'Validation failed', 400, validationErrors);
    }

    const result = await authService.login(req.body);
    return success(res, result, 'Login successful');
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res, next) {
  try {
    return success(res, req.user, 'Profile fetched');
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, getProfile };
