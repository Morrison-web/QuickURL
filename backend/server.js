import app from './app.js';
import { ENV } from './config/env.js';
import { initDB } from './config/db.js';

await initDB();

app.listen(ENV.PORT, () => {
    console.log(`Server started on http://localhost:${ENV.PORT}`);
});
