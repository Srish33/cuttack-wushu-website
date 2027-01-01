import { createApp } from './app.js';
import { env } from './config/env.js';
import { connectDB } from './database/connection/connectDB.js';
import { ensureSystemRoles } from './modules/administration/administration.service.js';

const app = createApp({ clientOrigin: env.CLIENT_URI });

connectDB(env.MONGODB_URI, env.DNS_SERVERS)
  .then(async () => {
    try {
      await ensureSystemRoles();
    } catch (err) {
      console.error(
        'Failed to ensure system roles:',
        err instanceof Error ? err.message : String(err),
      );
    }
    app.listen(env.PORT, () => {
      console.log(`Server running on http://localhost:${env.PORT}`);
    });
  })
  .catch((err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Database connection failed:', message);
    process.exit(1);
  });
