const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const dataService = require('./data.service');
const { jwtSecret, jwtExpiresIn } = require('../config/env');

const SALT_ROUNDS = 10;

function sanitizeUser(user) {
  const { password, ...safe } = user;
  return safe;
}

function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    jwtSecret,
    { expiresIn: jwtExpiresIn }
  );
}

async function register({ name, email, password, phone, role }) {
  const existing = await dataService.findOne('users', (u) => u.email === email.toLowerCase());
  if (existing) {
    const err = new Error('Email already registered');
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await dataService.create('users', {
    id: `user-${uuidv4().slice(0, 8)}`,
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    phone,
    role: role || 'buyer',
    isVerified: role === 'buyer',
    createdAt: new Date().toISOString(),
  });

  if (role === 'dealer') {
    await dataService.create('dealers', {
      id: `dealer-${uuidv4().slice(0, 8)}`,
      userId: user.id,
      companyName: `${name}'s Properties`,
      licenseNumber: '',
      address: '',
      city: '',
      experience: 0,
      totalListings: 0,
      isVerified: false,
      rating: 0,
      createdAt: new Date().toISOString(),
    });
  }

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
}

async function login({ email, password }) {
  const user = await dataService.findOne('users', (u) => u.email === email.toLowerCase());
  if (!user) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
}

async function getUserById(id) {
  const user = await dataService.findById('users', id);
  return user ? sanitizeUser(user) : null;
}

module.exports = {
  register,
  login,
  getUserById,
  sanitizeUser,
};
