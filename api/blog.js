import crypto from 'crypto';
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
        CREATE TABLE IF NOT EXISTS blog_posts (
            id SERIAL PRIMARY KEY,
            title VARCHAR(180) NOT NOT NULL,
            slug VARCHAR(220) UNIQUE NOT NULL,
            excerpt VARCHAR(500) NOT NULL DEFAULT '',
            content TEXT NOT NULL,
            featured_image TEXT NOT NULL DEFAULT '',
            category VARCHAR(80) NOT NULL DEFAULT 'General',
            status VARCHAR(20) NOT NULL DEFAULT 'draft',
            published_at TIMESTAMPTZ,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
    `.replace('NOT NOT NULL', 'NOT NULL'));

    schemaReady = true;
}

function adminToken() {
    const secret = process.env.ADMIN_AUTH_SECRET || process.env.GMAIL_APP_PASSWORD || 'change-this-secret';
    const password = process.env.ADMIN_PASSWORD || '';
    if (!password) return '';

    return crypto
        .createHmac('sha256', secret)
        .update(`portfolio-admin:${password}`)
        .digest('hex');
}

function isAuthorized(request) {
    const authorization = request.headers.authorization || '';
    return authorization === `Bearer ${adminToken()}`;
}

function makeSlug(value) {
    return String(value || '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 220);
}

export default async function handler(request, response) {
    response.setHeader('Content-Type', 'application/json');

    if (request.method === 'OPTIONS') {
        response.setHeader('Access-Control-Allow-Origin', '*');
        response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
        return response.status(200).end();
    }

    if (!process.env.DATABASE_URL) {
        return response.status(503).json({ success: false, message: 'Database is not configured.' });
    }

    try {
        await ensureSchema();

        if (request.method === 'GET') {
            const { slug, admin } = request.query || {};

            if (admin === 'true') {
                if (!isAuthorized(request)) {
                    return response.status(401).json({ success: false, message: 'Unauthorized' });
                }

                const result = await pool.query(
                    'SELECT id, title, slug, excerpt, content, featured_image, category, status, published_at, created_at, updated_at FROM blog_posts ORDER BY created_at DESC'
                );
                return response.status(200).json({ success: true, posts: result.rows });
            }

            if (slug) {
                const result = await pool.query(
                    "SELECT id, title, slug, excerpt, content, featured_image, category, status, published_at, created_at, updated_at FROM blog_posts WHERE slug = $1 AND status = 'published'",
                    [String(slug)]
                );
                if (!result.rows.length) {
                    return response.status(404).json({ success: false, message: 'Post not found' });
                }
                return response.status(200).json({ success: true, post: result.rows[0] });
            }

            const result = await pool.query(
                "SELECT id, title, slug, excerpt, featured_image, category, status, published_at, created_at FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC NULLS LAST, created_at DESC"
            );
            return response.status(200).json({ success: true, posts: result.rows });
        }

        if (request.method === 'POST' || request.method === 'PUT') {
            if (!isAuthorized(request)) {
                return response.status(401).json({ success: false, message: 'Unauthorized' });
            }

            const body = request.body || {};
            const title = String(body.title || '').trim();
            const content = String(body.content || '').trim();

            if (!title || !content) {
                return response.status(400).json({ success: false, message: 'Title and content are required.' });
            }

            let slug = makeSlug(body.slug || title);
            if (!slug) slug = `post-${Date.now()}`;

            const excerpt = String(body.excerpt || '').trim().slice(0, 500);
            const featuredImage = String(body.featuredImage || '').trim();
            const category = String(body.category || 'General').trim().slice(0, 80);
            const status = body.status === 'published' ? 'published' : 'draft';
            const publishedAt = status === 'published' ? new Date().toISOString() : null;

            if (request.method === 'POST') {
                const result = await pool.query(`
                    INSERT INTO blog_posts (title, slug, excerpt, content, featured_image, category, status, published_at)
                    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
                    RETURNING *
                `, [title, slug, excerpt, content, featuredImage, category, status, publishedAt]);
                return response.status(201).json({ success: true, post: result.rows[0] });
            }

            const id = Number(body.id);
            if (!id) return response.status(400).json({ success: false, message: 'Post id is required.' });

            const result = await pool.query(`
                UPDATE blog_posts
                SET title=$1, slug=$2, excerpt=$3, content=$4, featured_image=$5, category=$6,
                    status=$7, published_at=COALESCE($8, published_at), updated_at=NOW()
                WHERE id=$9
                RETURNING *
            `, [title, slug, excerpt, content, featuredImage, category, status, publishedAt, id]);

            if (!result.rows.length) return response.status(404).json({ success: false, message: 'Post not found' });
            return response.status(200).json({ success: true, post: result.rows[0] });
        }

        if (request.method === 'DELETE') {
            if (!isAuthorized(request)) {
                return response.status(401).json({ success: false, message: 'Unauthorized' });
            }

            const id = Number(request.query?.id || (request.body || {}).id);
            if (!id) return response.status(400).json({ success: false, message: 'Post id is required.' });

            await pool.query('DELETE FROM blog_posts WHERE id=$1', [id]);
            return response.status(200).json({ success: true });
        }

        return response.status(405).json({ success: false, message: 'Method not allowed' });
    } catch (error) {
        console.error('Blog API error:', error);
        return response.status(500).json({ success: false, message: 'Blog operation failed.' });
    }
}
