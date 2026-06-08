import pg from 'pg';
import { ENV } from './env.js';

const { Pool } = pg;

console.log('DB Config:', {
    host: ENV.DB_HOST,
    port: ENV.DB_PORT,
    database: ENV.DB_NAME,
    user: ENV.DB_USER,
    password: ENV.DB_PASSWORD ? '***' : 'undefined',
});

export const pool = new Pool({
    host: ENV.DB_HOST,
    port: ENV.DB_PORT,
    database: ENV.DB_NAME,
    user: ENV.DB_USER,
    password: ENV.DB_PASSWORD,
    ssl: false,
});

export async function initDB() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS urls (
            id          SERIAL PRIMARY KEY,
            slug        VARCHAR(10) UNIQUE NOT NULL,
            original_url TEXT NOT NULL,
            created_at  TIMESTAMP DEFAULT NOW()
        )
    `);
    console.log('Database ready');
}
