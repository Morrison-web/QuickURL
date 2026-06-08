import { findBySlug } from '../models/url.model.js';

export async function redirectToUrl(req, res) {
    const { slug } = req.params;

    try {
        const record = await findBySlug(slug);

        if (!record) {
            return res.status(404).json({ error: 'Short URL not found' });
        }

        res.redirect(302, record.original_url);
    } catch (err) {
        res.status(500).json({ error: 'Redirect failed' });
    }
}
