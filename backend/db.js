const { Pool } = require('pg');
require('dotenv').config();
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.NODE_ENV === 'production'
        ? { rejectUnauthorized: false }
        : undefined
    })
  : new Pool();

module.exports = pool;
