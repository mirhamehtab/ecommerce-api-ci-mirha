const { Pool } = require('pg');
require('dotenv').config();

// Connect to PostgreSQL using DATABASE_URL or local users_ci_db defaults
const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    'postgres://postgres:1234@localhost:5432/users_ci_db',
});

// Ensure the users table exists before running queries or tests
async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(120) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

module.exports = { pool, initializeDatabase };