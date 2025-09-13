import app from './app';
import { ENV } from './utils/env';

const server = app.listen(ENV.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`⚡ Server running at http://localhost:${ENV.PORT} in ${ENV.NODE_ENV} mode`);
});

// graceful shutdown
process.on('SIGINT', () => {
  // eslint-disable-next-line no-console
  console.log('Shutting down...');
  server.close(() => process.exit(0));
});
