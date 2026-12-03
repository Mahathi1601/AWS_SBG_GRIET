import { resolve } from 'node:path';
import { createApp } from './app.js';
import { loadContent } from '../lib/content/load.js';
import { urlSettings } from '../lib/urls.js';

const publicRoot = resolve(process.cwd(), 'public');const content = loadContent(resolve('src/content'), publicRoot);
const urls = urlSettings(process.env);
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';

const server = createApp({ content, publicRoot, urls });

server.on('error', (err) => {
  console.error('SERVER ERROR:', err);
});

server.listen(port, host, () => {
  console.log(`Server running at http://localhost:${port}`);
});

function shutdown() {
  server.close((error) => {
    if (error) {
      console.error(error);
      process.exitCode = 1;
    }
  });
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
