import { generateSlug } from '../utils/slug.js';
import { createUrl, getAllUrls, deleteUrlById } from '../models/url.model.js';
import { ENV } from '../config/env.js';

export async function getAll(req, res) {
    try {
        const urls = await getAllUrls();
        const result = urls.map(row => ({
            ...row,
            shortUrl: `${ENV.FRONTEND_URL}/api/v1/redirect/${row.slug}`,
        }));
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: 'Failed to retrieve URLs' });
    }
}

export async function shortenUrl(req, res) {
    const { url } = req.body;

    if (!url || !url.startsWith('http')) {
        return res.status(400).json({ error: 'A valid URL starting with http is required' });
    }

    try {
        const slug = generateSlug();
        await createUrl(slug, url);
        res.status(201).json({
            slug,
            shortUrl: `${ENV.FRONTEND_URL}/api/v1/redirect/${slug}`,
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to shorten URL' });
    }
}

export async function deleteUrl(req, res) {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID' });

    try {
        const deleted = await deleteUrlById(id);
        if (!deleted) return res.status(404).json({ error: 'URL not found' });
        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete URL' });
    }
}
