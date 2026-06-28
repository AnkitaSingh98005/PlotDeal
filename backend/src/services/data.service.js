const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');

class DataService {
  async findAll(collection, filterFn = null) {
    const data = await db.readCollection(collection);
    return filterFn ? data.filter(filterFn) : data;
  }

  async findById(collection, id) {
    const data = await db.readCollection(collection);
    return data.find((item) => item.id === id) || null;
  }

  async findOne(collection, predicate) {
    const data = await db.readCollection(collection);
    return data.find(predicate) || null;
  }

  async create(collection, item) {
    const data = await db.readCollection(collection);
    const newItem = { id: item.id || `${collection.slice(0, -1)}-${uuidv4().slice(0, 8)}`, ...item };
    data.push(newItem);
    await db.writeCollection(collection, data);
    return newItem;
  }

  async update(collection, id, updates) {
    const data = await db.readCollection(collection);
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return null;

    data[index] = { ...data[index], ...updates };
    await db.writeCollection(collection, data);
    return data[index];
  }

  async delete(collection, id) {
    const data = await db.readCollection(collection);
    const index = data.findIndex((item) => item.id === id);
    if (index === -1) return false;

    data.splice(index, 1);
    await db.writeCollection(collection, data);
    return true;
  }
}

module.exports = new DataService();
