import nodemailer from 'nodemailer';

export default async function handler(request, response) {
    response.setHeader('Access-Control-Allow-Origin', '*');
    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (request.method === 'OPTIONS') {
        return response.status(200).end();
    }

    if (request.method !== 'POST') {
        return response.status(405).json({ success: false, message: 'Method not allowed' });
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const recipient = process.env.CONTACT_TO_EMAIL || 'monumlk01@gmail.com';

    if (!gmailUser || !gmailAppPassword) {
        return response.status(503).json({
            success: false,
            message: 'Visit email notifications are not configured.',
        });
    }

    const details = request.body || {};
    const forwardedIp = request.headers['x-forwarded-for'];
    const ipAddress = Array.isArray(forwardedIp)
        ? forwardedIp[0]
        : String(forwardedIp || request.headers['x-real-ip'] || 'Unknown').split(',')[0].trim();

    const visitedAt = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'medium',
        timeStyle: 'medium',
    });

    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: gmailUser,
                pass: gmailAppPassword,
            },
        });

        await transporter.sendMail({
            from: `Portfolio Notifications <${gmailUser}>`,
            to: recipient,
            subject: 'Someone opened your portfolio',
            text: [
                'A visitor opened your portfolio.',
                `Time (IST): ${visitedAt}`,
                `Page: ${details.page || 'Unknown'}`,
                `Referrer: ${details.referrer || 'Direct visit'}`,
                `IP Address: ${ipAddress}`,
                `Language: ${details.language || 'Unknown'}`,
                `Screen: ${details.screen || 'Unknown'}`,
                `Device: ${details.userAgent || 'Unknown'}`,
            ].join('\n'),
            html: `
                <h2>Portfolio visit notification</h2>
                <p><strong>Someone opened your portfolio.</strong></p>
                <p><strong>Time (IST):</strong> ${visitedAt}</p>
                <p><strong>Page:</strong> ${details.page || 'Unknown'}</p>
                <p><strong>Referrer:</strong> ${details.referrer || 'Direct visit'}</p>
                <p><strong>IP Address:</strong> ${ipAddress}</p>
                <p><strong>Language:</strong> ${details.language || 'Unknown'}</p>
                <p><strong>Screen:</strong> ${details.screen || 'Unknown'}</p>
                <p><strong>Device:</strong><br>${details.userAgent || 'Unknown'}</p>
            `,
        });

        return response.status(200).json({ success: true });
    } catch (error) {
        console.error('Portfolio visit email failed:', error);
        return response.status(500).json({
            success: false,
            message: 'Gmail notification could not be sent.',
        });
    }
}
