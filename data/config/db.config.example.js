/**
 * Example database configuration for future MongoDB/PostgreSQL migration.
 * Copy to backend and wire into db.js when switching from JSON files.
 */

module.exports = {
  // MongoDB example
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/plotdeal',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  },

  // PostgreSQL example
  postgres: {
    host: process.env.PG_HOST || 'localhost',
    port: process.env.PG_PORT || 5432,
    database: process.env.PG_DATABASE || 'plotdeal',
    user: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD || '',
  },

  // Connection pool settings
  pool: {
    min: 2,
    max: 10,
  },
};
