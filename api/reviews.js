import pg from 'pg';

const { Pool } = pg;
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL?.includes('sslmode=') ? { rejectUnauthorized: false } : undefined,
});

let schemaReady;

async function ensureSchema() {
    if (schemaReady) return;

    await pool.query(`
        CREATE TABLE IF NOT EXISTS client_reviews (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            role VARCHAR(120) NOT NULL DEFAULT '',
            rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
            message TEXT NOT NULL,
            approved BOOLEAN NOT NULL DEFAULT TRUE,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
    `);

    schemaReady = true;
}

export default async function handler(request, response) {
    response.setHeader('Content-Type', 'application/json');

    if (request.method === 'OPTIONS') {
        response.setHeader('Access-Control-Allow-Origin', '*');
        response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        return response.status(200).end();
    }

    if (!process.env.DATABASE_URL) {
        return response.status(503).json({ success: false, message: 'Database is not configured.' });
    }

    try {
        await ensureSchema();

        if (request.method === 'GET') {
            const result = await pool.query(`
                SELECT id, name, role, rating, message, created_at
                FROM client_reviews
                WHERE approved = TRUE
                ORDER BY created_at DESC
            `);

            const reviews = result.rows;
            const average = reviews.length
                ? reviews.reduce((sum, item) => sum + Number(item.rating), 0) / reviews.length
                : 0;

            return response.status(200).json({ success: true, reviews, average });
        }

        if (request.method === 'POST') {
            const body = request.body || {};
            const name = String(body.name || '').trim();
            const role = String(body.role || '').trim();
            const message = String(body.message || '').trim();
            const rating = Number(body.rating);

            if (!name || !message) {
                return response.status(400).json({ success: false, message: 'Name and review message are required.' });
            }

            if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
                return response.status(400).json({ success: false, message: 'Please select a rating from 1 to 5.' });
            }

            if (name.length > 100 || role.length > 120 || message.length > 1500) {
                return response.status(400).json({ success: false, message: 'Review details are too long.' });
            }

            const result = await pool.query(`
                INSERT INTO client_reviews (name, role, rating, message, approved)
                VALUES ($1, $2, $3, $4, TRUE)
                RETURNING id, name, role, rating, message, created_at
            `, [name, role, rating, message]);

            return response.status(201).json({ success: true, review: result.rows[0] });
        }

        return response.status(405).json({ success: false, message: 'Method not allowed' });
    } catch (error) {
        console.error('Review API error:', error);
        return response.status(500).json({ success: false, message: 'Could not process review.' });
    }
}
