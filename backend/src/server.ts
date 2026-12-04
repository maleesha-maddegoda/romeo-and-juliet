import { createApp } from './app';
import { config } from './config';
import { initDatabase } from './db';

const startServer = async () => {
  await initDatabase();

  const app = createApp();
  app.listen(config.port, () => {
    console.log(`===============================================`);
    console.log(` Romeo & Juliet Backend Server running on port ${config.port}`);
    console.log(` Health check: http://localhost:${config.port}/api/health`);
    console.log(`===============================================`);
  });
};

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
