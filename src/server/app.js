import express from 'express';
import multer from 'multer';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes } from '../config/routes.js';
import { catalog } from '../lib/catalog.js';
import { Document } from '../components/shell/Document.jsx';
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Events from '../pages/Events.jsx';
import Registration from '../pages/Registration.jsx';
import Resources from '../pages/Resources.jsx';
import Team from '../pages/Team.jsx';
import NotFound from '../pages/NotFound.jsx';
import { registerDiscovery, robotsResponse } from './discovery.js';

const pages = {
  home: Home,
  about: About,
  events: Events,
  resources: Resources,
  team: Team,
};

const fontDir = dirname(
  fileURLToPath(import.meta.resolve('@fontsource-variable/open-sans'))
);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});
const GOOGLE_SHEET_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbxtz8aEEvfkWPuJ_4aLPX2KYwb-C7mEb_v_IWCL2MpOqf1BDr1s1A-6NuszX-mom6F4/exec';

export function createApp({
  content,
  publicRoot,
  urls,
  clock = Date.now,
  logger = console,
}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));

  app.use((_req, res, next) => {
    res.set({
      'Content-Security-Policy':
        "default-src 'self'; script-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
    });
    if (!urls.indexable) {
      res.set('X-Robots-Tag', 'noindex, follow');
    }
    next();
  });

  const router = express.Router({ strict: true, caseSensitive: true });

  app.get('/healthz', (_req, res) => res.type('text').send('ok'));
  if (urls.base) {
    app.get('/robots.txt', robotsResponse(urls));
  }

  router.get('/fonts/open-sans-latin-wght-normal.woff2', (_req, res) =>
    res.sendFile(join(fontDir, 'files', 'open-sans-latin-wght-normal.woff2'), {
      maxAge: '1d',
    })
  );
  router.get('/fonts/open-sans-license.txt', (_req, res) =>
    res.sendFile(join(fontDir, 'LICENSE'))
  );
  router.use(
    express.static(publicRoot, {
      index: false,
      redirect: false,
      maxAge: '1h',
    })
  );

  registerDiscovery(router, urls);
  router.get(['/contact', '/contact/'], (_req, res) =>
    res.redirect(308, urls.href('/#contact'))
  );

  function render(res, { route, page, Component, status, eventQuery, registrationQuery }) {
    if (route?.key === 'events') {
      const policy = res.get('Content-Security-Policy');
      res.set('Content-Security-Policy', policy.replace("form-action 'none'", "form-action 'self'"));
    }

    const data = catalog(content, clock());
    const props = { site: content.site, page, urls, data, eventQuery, registrationQuery };
    const document = createElement(
      Document,
      { ...props, current: route?.key, path: route?.path },
      createElement(Component, props)
    );

    res
      .status(status)
      .set('Cache-Control', 'no-store')
      .type('html')
      .send('<!doctype html>' + renderToStaticMarkup(document));
  }

  function redirect(req, res, path) {
    const query = req.originalUrl.indexOf('?');
    res.redirect(
      308,
      urls.href(path) + (query < 0 ? '' : req.originalUrl.slice(query))
    );
  }

  if (urls.base) {
    app.get(urls.base, (req, res, next) => {
      // The parent app can match a trailing slash too. Let the mounted router handle it.
      if (req.path.endsWith('/')) return next();
      redirect(req, res, '/');
    });
  }

  const registrationRoute = {
    key: 'registration',
    path: '/register/cloud-verse/',
  };
  router.post(
    registrationRoute.path,
    (req, res, next) => {
      const policy = res.get('Content-Security-Policy');
      res.set(
        'Content-Security-Policy',
        policy
          .replace("form-action 'none'", "form-action 'self'")
          .replace("frame-ancestors 'none'", "frame-src 'self'; frame-ancestors 'none'")
      );
      next();
    },
    upload.single('paymentScreenshot'),
    async (req, res, next) => {
      try {
        const fields = req.body || {};
        let formSection = String(fields.section || '').trim();
        if (!formSection) {
          if (req.file) formSection = '3';
          else if (fields.paymentDone) formSection = '2';
          else if (fields.registrationType) formSection = '1';
        }
        const forwardTo = (step, extra = {}) => {
          const params = new URLSearchParams();
          params.set('step', String(step));
          for (const [name, value] of Object.entries({ ...fields, ...extra })) {
            if (name !== 'section' && name !== 'paymentScreenshot' && value !== undefined) {
              params.set(name, String(value));
            }
          }
          res.redirect(303, urls.href(`/register/cloud-verse/?${params}`));
        };

        if (formSection === '1') {
          const required = ['fullName', 'rollNumber', 'phoneNumber', 'year', 'branch', 'sectionName', 'registrationType'];
          if (required.some(field => !String(fields[field] || '').trim())) {
            return res.status(400).type('text').send('Please complete all required fields.');
          }
          if (!/^[0-9]{10}$/.test(fields.phoneNumber)) {
            return res.status(400).type('text').send('Enter a valid 10-digit phone number.');
          }
          return forwardTo(2);
        }

        if (formSection === '2') {
          if (fields.paymentDone !== 'Yes') {
            return res.status(400).type('text').send('Complete the payment before continuing.');
          }
          if (fields.registrationType === 'Team') {
            for (const member of [2, 3, 4]) {
              for (const field of ['Name', 'RollNumber', 'YearBranchSection']) {
                if (!String(fields[`member${member}${field}`] || '').trim()) {
                  return res.status(400).type('text').send('Complete all team member details.');
                }
              }
            }
          }
          return forwardTo(3);
        }

        if (formSection === '4') {
          formSection = '3';
        }
        if (formSection !== '3') {
          return res.status(400).type('text').send(`Invalid registration section: ${formSection || 'missing'}.`);
        }

        const required = [
          'fullName',
          'rollNumber',
          'phoneNumber',
          'year',
          'branch',
          'sectionName',
          'registrationType',
          'paymentDone',
          'whatsappJoined',
        ];
        if (required.some(field => !String(fields[field] || '').trim())) {
          return res.status(400).type('text').send('Please complete all required fields.');
        }
        if (!/^[0-9]{10}$/.test(fields.phoneNumber)) {
          return res.status(400).type('text').send('Enter a valid 10-digit phone number.');
        }
        if (!req.file) {
          return res.status(400).type('text').send('Upload your payment screenshot.');
        }

        const response = {
          submittedAt: new Date().toISOString(),
          ...fields,
          section: fields.sectionName,
          paymentScreenshot: {
            name: req.file.originalname,
            type: req.file.mimetype,
            data: req.file.buffer.toString('base64'),
          },
        };
        const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL || GOOGLE_SHEET_WEBHOOK_URL;
        if (webhookUrl) {
          const webhookResponse = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });
          if (!webhookResponse.ok) throw new Error('Spreadsheet webhook rejected the registration');
        } else {
          const dataDirectory = join(process.cwd(), 'data');
          await mkdir(dataDirectory, { recursive: true });
          const columns = [
            'submittedAt', 'fullName', 'rollNumber', 'phoneNumber', 'year', 'branch',
            'sectionName', 'registrationType', 'member2Name', 'member2RollNumber',
            'member2YearBranchSection', 'member3Name', 'member3RollNumber',
            'member3YearBranchSection', 'member4Name', 'member4RollNumber',
            'member4YearBranchSection', 'paymentDone', 'whatsappJoined',
            'paymentScreenshotName',
          ];
          const csv = join(dataDirectory, 'cloud-verse-registrations.csv');
          const values = columns.map(column =>
            column === 'paymentScreenshotName'
              ? req.file.originalname
              : String(response[column] || '')
          );
          await appendFile(csv, values.map(value => `"${value.replace(/"/g, '""')}"`).join(',') + '\n');
        }

        res.redirect(303, urls.href('/register/cloud-verse/?submitted=1'));
      } catch (error) {
        next(error);
      }
    }
  );
  router.get(registrationRoute.path.slice(0, -1), (req, res) =>
    redirect(req, res, registrationRoute.path)
  );
  router.get(registrationRoute.path, (req, res) => {
    const policy = res.get('Content-Security-Policy');
    res.set(
      'Content-Security-Policy',
      policy
        .replace("default-src 'self'", "default-src 'self'; img-src 'self' https://docs.google.com/forms-images-rt/")
        .replace("form-action 'none'", "form-action 'self'")
    );
    render(res, {
      route: registrationRoute,
      page: {
        title: 'Cloud Verse Registration',
        description: 'Register for the Cloud Verse AWS Amplify and AWS Bedrock workshop.',
      },
      Component: Registration,
      status: 200,
      registrationQuery: req.query,
    });
  });

  for (const route of routes) {
    if (route.path !== '/') {
      router.get(route.path.slice(0, -1), (req, res) =>
        redirect(req, res, route.path)
      );
    }
    router.get(route.path, (req, res) =>
      render(res, {
        route,
        page: content.pages[route.key],
        Component: pages[route.key],
        status: 200,
        eventQuery: route.key === 'events' ? req.query : undefined,
      })
    );
  }

  app.use(urls.base || '/', router);

  app.use((_req, res) => {
    res.set('X-Robots-Tag', 'noindex');
    render(res, {
      page: {
        title: 'Page not found',
        intro: 'The page may have moved. Use the menu or return home.',
        description: 'Page not found.',
      },
      Component: NotFound,
      status: 404,
    });
  });

  app.use((error, _req, res, next) => {
    logger.error(error);
    if (res.headersSent) return next(error);
    res
      .status(500)
      .type('text')
      .send('The website could not load this page. Please try again later.');
  });

  return app;
}
