require('dotenv').config();
const path = require('path');

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'plotdeal-dev-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  dataPath: path.resolve(__dirname, process.env.DATA_PATH || '../../../data'),
  corsOrigin: process.env.CORS_ORIGIN || '*',
};
