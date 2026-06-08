import { pool } from '../config/db.js';

export async function createUrl(slug, originalUrl) {
    const { rows } = await pool.query(
        'INSERT INTO urls (slug, original_url) VALUES ($1, $2) RETURNING *',
        [slug, originalUrl]
    );
    return rows[0];
}

export async function findBySlug(slug) {
    const { rows } = await pool.query(
        'SELECT * FROM urls WHERE slug = $1',
        [slug]
    );
    return rows[0] ?? null;
}

export async function getAllUrls() {
    const { rows } = await pool.query(
        'SELECT * FROM urls ORDER BY created_at DESC'
    );
    return rows;
}

export async function deleteUrlById(id) {
    const { rowCount } = await pool.query(
        'DELETE FROM urls WHERE id = $1',
        [id]
    );
    return rowCount > 0;
}
