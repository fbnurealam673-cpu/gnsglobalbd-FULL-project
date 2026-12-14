 /* import mysql from 'mysql2/promise';
const g = globalThis;
export const pool = g._pool || (g._pool = mysql.createPool({ host: process.env.DB_HOST || '127.0.0.1', user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME, connectionLimit: 10, charset: 'utf8mb4' }));
export const q = async (sql, p = []) => (await pool.query(sql, p))[0];
*/

import mysql from 'mysql2/promise';

const g = globalThis;

export const pool =
  g._pool ||
  (g._pool = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT) || 4000,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    ssl: {
      minVersion: 'TLSv1.2',
      rejectUnauthorized: true,
    },
    connectionLimit: 10,
    charset: 'utf8mb4',
  }));

export const q = async (sql, p = []) => (await pool.query(sql, p))[0];
