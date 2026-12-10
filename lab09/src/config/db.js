import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const isLocal =
    process.env.DB_HOST === 'localhost' ||
    process.env.DB_HOST === '127.0.0.1';

const useSSL =
    process.env.DB_SSL === 'true' ||
    (!isLocal && process.env.DB_SSL !== 'false');

export const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: useSSL ? { rejectUnauthorized: false } : false,
});

export const query = (text, params) => pool.query(text, params);

export async function verificarConexion() {
    const client = await pool.connect();
    try {
        await client.query('SELECT 1');
        console.log('Conexion a PostgreSQL establecida correctamente');
    } finally {
        client.release();
    }
}