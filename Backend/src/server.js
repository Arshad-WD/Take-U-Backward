import http from 'http';
import env from './config/env.js';
import logger from './config/logger.js';
import { connectDB } from './config/db.js';
import app from './app.js';

async function start() {
  await connectDB();

  const server = http.createServer(app);

  server.listen(env.port, () => {
    logger.info(`🚀 Server running on ${env.baseUrl} (env: ${env.nodeEnv})`);
  });

  // Graceful shutdown
  const shutdown = () => {
    logger.info('Received shutdown signal');
    server.close(async () => {
      logger.info('HTTP server closed');
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
