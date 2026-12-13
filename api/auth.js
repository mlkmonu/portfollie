import crypto from 'crypto';

function createAdminToken() {
    const password = process.env.ADMIN_PASSWORD || '';
    const secret = process.env.ADMIN_AUTH_SECRET || process.env.GMAIL_APP_PASSWORD || 'change-this-secret';

    return crypto
        .createHmac('sha256', secret)
        .update(`portfolio-admin:${password}`)
        .digest('hex');
}

export default async function handler(request, response) {
    response.setHeader('Content-Type', 'application/json');

    if (request.method === 'OPTIONS') {
        response.setHeader('Access-Control-Allow-Origin', '*');
        response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        return response.status(200).end();
    }

    if (request.method !== 'POST') {
        return response.status(405).json({ success: false, message: 'Method not allowed' });
    }

    const password = String(request.body?.password || '').trim();
    const configuredPassword = String(process.env.ADMIN_PASSWORD || '').trim();

    if (!configuredPassword) {
        return response.status(503).json({ success: false, message: 'Admin password is not configured.' });
    }

    if (!password || password !== configuredPassword) {
        return response.status(401).json({ success: false, message: 'Invalid password' });
    }

    return response.status(200).json({
        success: true,
        token: createAdminToken(),
    });
}
