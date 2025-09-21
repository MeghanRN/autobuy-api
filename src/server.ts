import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import type { TrackRequest, ProductExtract } from './types.js';
import { Store } from './store.js';
import { computeEffectivePrice } from './priceCheck.js';
import { sendEmail } from './email.js';


const app = express();
app.use(cors());
app.use(express.json());


app.get('/api/health', (_req, res) => res.json({ ok: true }));


app.post('/api/track', async (req, res) => {
    const body = req.body as TrackRequest;
    if (!body?.product?.title) return res.status(400).json({ ok: false, error: 'Missing product' });
    const id = randomUUID();
    Store.add({ ...body, id, createdAt: Date.now() });
    res.json({ ok: true, id });
});


app.post('/api/check', async (_req, res) => {
    const hits: any[] = [];
    for (const t of Store.all()) {
        const { price, url } = await computeEffectivePrice(t);
        if (price <= t.targetPrice) {
            hits.push({ id: t.id, title: t.product.title, url, price });
            if (t.email) {
                try {
                    await sendEmail(t.email, `Price hit: ${t.product.title}`, `<p>Now ${price}. <a href='${url}'>Buy now</a></p>`);
                } catch (e) { console.error('email failed', e); }
            }
        }
    }
    res.json({ ok: true, hits });
});


// Local dev server; Vercel uses vercel.json routing
if (process.env.VERCEL !== '1') {
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`API on http://localhost:${port}`));
}


export default app;