import { nanoid } from 'nanoid';

export function generateSlug() {
    return nanoid(7);
}
