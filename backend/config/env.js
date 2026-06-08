import dotEnv from 'dotenv';

dotEnv.config();
export const ENV = {
    PORT: parseInt(process.env.PORT, 10) ?? 3450,
    DB_HOST: process.env.DB_HOST ?? 'localhost',
    DB_PORT: parseInt(process.env.DB_PORT, 10) ?? 5432,
    DB_NAME: process.env.DB_NAME ?? 'url_shortener',
    DB_USER: process.env.DB_USER ?? 'postgres',
    DB_PASSWORD: process.env.DB_PASSWORD ?? '',
    FRONTEND_URL: process.env.FRONTEND_URL ?? 'http://localhost:5173',
}