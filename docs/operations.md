# Website operations

## Updating club content

Use an event’s `registrationUrl` and `closesAt` fields for its **Register Now** link. To add an approved event photo, set the event’s optional `cover` fields `src`, `alt`, `width`, and `height`. Store cover files under `public/images/` and write their paths as `/images/filename.jpg` in the event record.

Each published event, resource, person and album goes in its corresponding directory under `src/content`. Use one Markdown file per record with YAML front matter. For collection records, set the kebab-case filename to match the `id` and quote date and timestamp values. The content validator accepts only HTTPS destinations in URL fields. The root settings file defines the institutional identity, approved contact channel, active term and optional social preview image.

| Directory | Fields most editors will change |
|---|---|
| events | Title, summary, venue, mode, start, end, schedule state and registration details |
| resources | Title, publisher, link, level, learning outcome and optional prerequisites |
| people | Display name, approved role, team group, term and optional portrait |
| albums | Date, occasion title, captions, image metadata and optional related event ID |

Check the schemas in `src/lib/content/schema.js` for exact field names. Keep source originals and approval records in the college’s controlled storage. Add approved derivatives under `public/images` with intrinsic dimensions and alternate text in the content record. Mark reviewed records published, run `npm run check:content`, then review the deployed preview before merging. Express reads content at startup. An edit takes effect on deployment or restart. Registration status is calculated on each page request.

## Managed Node hosting

Use a club-owned Node.js 24 service with `npm ci && npm run build` as the build command and `npm start` as the start command. Run the content and integration checks in CI before promoting a release.

- Set `NODE_ENV=production` and set `SITE_ORIGIN` to the public HTTPS origin once the site is approved for indexing. Preview deployments can use a separate Node environment value or leave `SITE_ORIGIN` unset to stay out of search.
- The host provides `PORT`. Configure the health probe at `/healthz`. Leave `BASE_PATH` empty on a dedicated domain. If deploying below a path, set it to a value such as `/aws_griet` and make sure the proxy forwards that prefix.
- Check all six URLs, HTTPS headers, sitemap, 404 responses, mobile navigation and the shared contact footer after deployment. Roll back by redeploying the last verified release commit and checking the health probe again.

## Content needed before launch

Confirm the institutional contact or published enquiry URL, approved affiliation wording and hosting ownership. The shared footer links to the GRIET website and shows Instagram, Meetup and LinkedIn icons pending approved URLs. Add club event details, the current roster and approved photographs as they become available. Each page already has a public-facing empty state.
