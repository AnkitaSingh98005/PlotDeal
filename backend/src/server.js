const bcrypt = require('bcryptjs');
const fs = require('fs').promises;
const path = require('path');
const { dataPath } = require('./config/env');

/**
 * Seeds bcrypt hashes for mock users on first run.
 * Default password for all seed users: password123
 */
async function seedPasswords() {
  const usersPath = path.join(dataPath, 'users.json');
  const data = JSON.parse(await fs.readFile(usersPath, 'utf-8'));
  let updated = false;

  for (const user of data) {
    if (!user.password.startsWith('$2a$') || user.password.length < 50) {
      user.password = await bcrypt.hash('password123', 10);
      updated = true;
    }
  }

  if (updated) {
    await fs.writeFile(usersPath, JSON.stringify(data, null, 2), 'utf-8');
    console.log('[Seed] User passwords set to: password123');
  }
}

const app = require('./app');
const { port } = require('./config/env');

async function start() {
  try {
    await seedPasswords();
    app.listen(port, () => {
      console.log(`PlotDeal API running on http://localhost:${port}`);
      console.log(`Health check: http://localhost:${port}/api/health`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
