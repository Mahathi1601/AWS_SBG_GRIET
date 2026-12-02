export function urlSettings({
  SITE_ORIGIN,
  BASE_PATH = '',
  NODE_ENV,
  PRESENTATION_DEMO,
} = {}) {
  const origin = new URL(SITE_ORIGIN || 'http://localhost:3000');
  if (
    !['http:', 'https:'].includes(origin.protocol) ||
    origin.href !== origin.origin + '/'
  ) {
    throw new Error('SITE_ORIGIN must be an HTTP(S) origin without a path.');
  }

  if (!/^(\/[a-zA-Z0-9_-]+)*$/.test(BASE_PATH)) {
    throw new Error('BASE_PATH must be empty or a path such as /aws_griet.');
  }

  const href = (path) => BASE_PATH + path;
  const absolute = (path) => origin.origin + href(path);
  const demo =
    PRESENTATION_DEMO === '1' ||
    (PRESENTATION_DEMO !== '0' && NODE_ENV !== 'production');

  return {
    href,
    absolute,
    base: BASE_PATH,
    demo,
    indexable:
      !demo && NODE_ENV === 'production' && origin.protocol === 'https:',
  };
}
