/**
 * Database abstraction layer for PlotDeal.
 *
 * CURRENT: Reads/writes JSON files from the data folder.
 * FUTURE: Replace file operations with MongoDB/PostgreSQL connection.
 *         See data/config/db.config.example.js for connection templates.
 */

const path = require('path');
const fs = require('fs').promises;
const { dataPath } = require('./env');

const COLLECTIONS = {
  users: 'users.json',
  plots: 'plots.json',
  dealers: 'dealers.json',
  inquiries: 'inquiries.json',
  requirements: 'requirements.json',
  favorites: 'favorites.json',
};

// In-memory cache for faster reads during a request cycle
const cache = new Map();

function getFilePath(collection) {
  const filename = COLLECTIONS[collection];
  if (!filename) throw new Error(`Unknown collection: ${collection}`);
  return path.join(dataPath, filename);
}

/**
 * FUTURE DB: connect()
 * async function connect() {
 *   if (process.env.MONGODB_URI) {
 *     await mongoose.connect(process.env.MONGODB_URI);
 *   } else if (process.env.PG_HOST) {
 *     pool = new Pool({ ... });
 *   }
 * }
 */

async function readCollection(collection) {
  if (cache.has(collection)) {
    return JSON.parse(JSON.stringify(cache.get(collection)));
  }

  const filePath = getFilePath(collection);
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(data);
    cache.set(collection, parsed);
    return JSON.parse(JSON.stringify(parsed));
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeCollection(collection, data) {
  const filePath = getFilePath(collection);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  cache.set(collection, data);
}

function invalidateCache(collection) {
  if (collection) {
    cache.delete(collection);
  } else {
    cache.clear();
  }
}

/**
 * FUTURE DB: disconnect()
 * async function disconnect() { await mongoose.disconnect(); }
 */

module.exports = {
  readCollection,
  writeCollection,
  invalidateCache,
  COLLECTIONS,
};
