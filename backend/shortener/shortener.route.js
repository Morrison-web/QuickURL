import { Router } from 'express';
import { shortenUrl, getAll, deleteUrl } from './shortener.controller.js';

const shortenedRouter = Router();

shortenedRouter.get('/', getAll);
shortenedRouter.post('/', shortenUrl);
shortenedRouter.delete('/:id', deleteUrl);

export { shortenedRouter };
