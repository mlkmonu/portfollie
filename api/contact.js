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

    const { name, email, projectType, message } = request.body || {};
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim();
    const cleanProjectType = String(projectType || 'Not specified').trim();
    const cleanMessage = String(message || '').trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
        return response.status(400).json({ success: false, message: 'Name, email and message are required.' });
    }

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
        return response.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const recipient = process.env.CONTACT_TO_EMAIL || 'monumlk01@gmail.com';

    if (!gmailUser || !gmailAppPassword) {
        return response.status(503).json({ success: false, message: 'Gmail delivery is not configured.' });
    }

    const escapeHtml = (value) => String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');

    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: gmailUser,
                pass: gmailAppPassword,
            },
        });

        await transporter.sendMail({
            from: `Portfolio Contact Form <${gmailUser}>`,
            to: recipient,
            replyTo: cleanEmail,
            subject: `New portfolio inquiry from ${cleanName}`,
            text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nProject Type: ${cleanProjectType}\n\nMessage:\n${cleanMessage}`,
            html: `
                <h2>New portfolio inquiry</h2>
                <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
                <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
                <p><strong>Project Type:</strong> ${escapeHtml(cleanProjectType)}</p>
                <p><strong>Message:</strong></p>
                <p>${escapeHtml(cleanMessage).replaceAll('\n', '<br>')}</p>
            `,
        });

        return response.status(200).json({ success: true, message: 'Message sent successfully.' });
    } catch (error) {
        console.error('Portfolio contact email failed:', error);
        return response.status(500).json({ success: false, message: 'Email delivery failed.' });
    }
}
