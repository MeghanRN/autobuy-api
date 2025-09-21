import 'dotenv/config';


export async function sendEmail(to: string, subject: string, html: string) {
    const key = process.env.SENDGRID_KEY;
    if (!key) {
        console.log(`[email mock] to=${to} subject=${subject}`);
        return { ok: true };
    }
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            personalizations: [{ to: [{ email: to }] }],
            from: { email: 'noreply@autobuy.local' },
            subject,
            content: [{ type: 'text/html', value: html }]
        })
    });
    if (!res.ok) throw new Error(`SendGrid error ${res.status}`);
    return { ok: true };
}