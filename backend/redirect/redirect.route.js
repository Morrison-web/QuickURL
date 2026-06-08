import { Router } from 'express';
import { redirectToUrl } from './redirect.controller.js';

const redirectRouter = Router();

redirectRouter.get('/:slug', redirectToUrl);

export { redirectRouter };
