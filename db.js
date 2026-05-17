require('dotenv').config();
const { Pool } = require('pg');

const itemsPool = new Pool({
  connectionString: process.env.DATABASE_URL
});

module.exports = itemsPool;
