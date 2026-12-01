import { resolve } from 'node:path';
import { loadContent } from '../src/lib/content/load.js';

loadContent(resolve('src/content'), resolve('public'));
console.log('Site content validated.');
