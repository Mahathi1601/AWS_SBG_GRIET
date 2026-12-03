import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { routes } from '../../config/routes.js';
import { schemas } from './schema.js';

const collections = ['events', 'resources', 'people', 'albums'];

export function loadContent(root, publicRoot) {
  function read(collection, filename) {
    const file = join(root, collection, filename + '.md');
    const source = readFileSync(file, 'utf8');
    if (!/^---\r?\n/.test(source)) {
      throw new Error(`${file}: expected YAML front matter.`);
    }

    const { data, content } = matter(source, { language: 'yaml' });
    const result = schemas[collection].safeParse(data);
    if (!result.success) {
      throw new Error(`${file}: ${result.error.message}`);
    }

    return { ...result.data, body: content.trim() };
  }

  const site = read('site', 'main');
  const pages = Object.fromEntries(
    routes.map(({ key }) => [key, read('pages', key)])
  );
  const data = { site, pages };

  for (const collection of collections) {
    const directory = join(root, collection);
    data[collection] = existsSync(directory)
      ? readdirSync(directory)
          .filter((file) => file.endsWith('.md'))
          .sort()
          .map((file) => {
            const filename = file.slice(0, -3);
            const record = read(collection, filename);
            if (record.id !== filename) {
              throw new Error(`${collection}/${file}: id must match filename.`);
            }
            return record;
          })
          .filter((record) => record.publication === 'published')
      : [];
  }

  const startOrders = data.resources.flatMap(
    (resource) => resource.startOrder ?? []
  );
  if (new Set(startOrders).size !== startOrders.length) {
    throw new Error('Resource startOrder values must be unique.');
  }

  for (const album of data.albums) {
    if (
      album.eventId &&
      !data.events.some((event) => event.id === album.eventId)
    ) {
      throw new Error(`Album ${album.id} must reference a published event.`);
    }
  }

  const media = [
    site.hero,
    ...data.events.map((event) => event.cover),
    ...data.people.map((person) => person.portrait),
    ...data.albums.flatMap((album) => album.photos),
  ];

  for (const image of media.filter(Boolean)) {
    for (const { src } of [image, ...(image.variants || [])]) {
      if (!existsSync(join(publicRoot, src.slice(1)))) {
        throw new Error(`Missing public asset: ${src}`);
      }
    }
  }

  return data;
}
