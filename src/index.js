import express from 'express';
import { resolve } from 'node:path';
import { createApp } from './server/app.js';
import { loadContent } from './lib/content/load.js';
import { urlSettings } from './lib/urls.js';

const app = express();
const publicRoot = resolve('public');
const content = loadContent(resolve('src/content'), publicRoot);
const urls = urlSettings(process.env);

export default createApp({ app, content, publicRoot, urls });
