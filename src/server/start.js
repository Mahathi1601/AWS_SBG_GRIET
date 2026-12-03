
import { resolve } from 'node:path';
import { createApp } from './app.js';
import { loadContent } from '../lib/content/load.js';
import { urlSettings } from '../lib/urls.js';

const publicRoot = resolve(process.cwd(), 'public');
const contentRoot = resolve(process.cwd(), 'src/content');

const content = loadContent(contentRoot, publicRoot);
const urls = urlSettings(process.env);

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';

const app = createApp({ content, publicRoot, urls });

const server = app.listen(port, host, () => {
  const address = server.address();
  const actualPort =
    typeof address === 'object' && address !== null
      ? address.port
      : port;

  console.log(`Server running at http://localhost:${actualPort}`);
});

server.on('error', (err) => {
  console.error('SERVER ERROR:', err);
});

function shutdown() {
  if (!server.listening) return;

  server.close((error) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
    }
  });
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
