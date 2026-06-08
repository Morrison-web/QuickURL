import express from 'express';
import cors from 'cors';
import { shortenedRouter } from './shortener/shortener.route.js';
import { redirectRouter } from './redirect/redirect.route.js';

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const API_VERSION = '/api/v1';

app.get('/', (req, res) => {
    res.send('Welcome to the URL Shortener API');
});

app.use(`${API_VERSION}/shortened`, shortenedRouter);
app.use(`${API_VERSION}/redirect`, redirectRouter);

export default app;
