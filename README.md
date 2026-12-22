# AWS Student Builder Group at GRIET

Students at [Gokaraju Rangaraju Institute of Engineering & Technology](https://www.griet.ac.in/) use this site to find hands-on AWS workshops, register for events, and get started with AWS Skill Builder.

[Instagram](https://www.instagram.com/aws.sbg_griet/) · [Meetup](https://www.meetup.com/aws-sbg-at-gokaraju-rangaraju-inst-of-engineering-and-tech/) · [LinkedIn](https://www.linkedin.com/company/aws-student-builder-group-at-griet/posts/?feedView=all)

## Cloud Verse

<img src="public/images/cloud-verse.jpg" alt="AWS logo over Earth" width="420">

**January 20–21 · GRIET College**

Cloud Verse is a two-day hands-on workshop covering **AWS Amplify** and **AWS Bedrock**. The event card links directly to the [registration form](https://forms.gle/eqs7jerkrYs9kdkC8).

## Run the site locally

Install **Node.js 24** and Git, then run the following commands.

```sh
git clone https://github.com/Mahathi1601/AWS_SBG_GRIET.git
cd AWS_SBG_GRIET
npm ci
npm run build
npm start
```

Open [the home page](http://localhost:3000/) or go directly to [Events](http://localhost:3000/events/).

Express serves HTML rendered by React. The build uses esbuild to bundle the server into `dist/server.mjs`. After editing JSX or server code, stop the running server with **Ctrl+C**, run `npm run build`, then run `npm start` again. Restart the server after Markdown edits because it reads content at startup.

## Find the right file

| Page | What students can do | Source |
| --- | --- | --- |
| Home | Explore the group and find community links | [Home.jsx](src/pages/Home.jsx) |
| About Us | Learn about the group and its faculty | [About.jsx](src/pages/About.jsx) |
| Events | Search workshops and open registration forms | [Events.jsx](src/pages/Events.jsx) |
| Resources | Follow the AWS Skill Builder registration guide and video | [Resources.jsx](src/pages/Resources.jsx) |
| Team | Meet student leaders and committee members | [Team.jsx](src/pages/Team.jsx) |

Page introductions and metadata live in [src/content/pages](src/content/pages). Shared navigation and document markup live in [src/components/shell](src/components/shell). The server serves [stylesheets](public/styles) and [images](public/images) directly from `public/`.

### Update an event

- **Cloud Verse** uses the `cloudVerse` object in [Events.jsx](src/pages/Events.jsx). Edit it to change the dates, venue, poster, or registration link. The display dates are plain text, so the card stays visible until a published catalog entry with the same ID replaces it or the announcement is removed.
- **Scheduled events** use Markdown files under `src/content/events/`. Create the directory for the first entry. Match the filename to the event ID, such as `cloud-verse.md` for `cloud-verse`. Use the [event schema](src/lib/content/schema.js) for required fields and set `publication` to `published` when ready.
- **Registration** for scheduled events requires an HTTPS link and a closing time at or before the start time. The [catalog](src/lib/catalog.js) closes registration at the deadline and removes completed events from the upcoming list.

## Check a change

```sh
npm run check:content
npm test
```

The content check validates Markdown front matter and referenced media. The test suite rebuilds the server and checks routes and assets at both `/` and `/aws_griet/`. [GitHub Actions](.github/workflows/check.yml) runs these checks on pushes and pull requests.

## Hosting

Run the built server with `npm start` on a Node.js host. Keep `src/content/`, `public/`, and the installed production dependencies available alongside the bundle.

| Setting | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | HTTP listening port |
| `HOST` | `0.0.0.0` | Network interface to bind |
| `SITE_ORIGIN` | `http://localhost:3000` | Public origin for absolute URLs, without a path |
| `BASE_PATH` | Empty | Optional path prefix such as `/aws_griet`, without a trailing slash |

For search indexing, set `NODE_ENV=production`, use an HTTPS `SITE_ORIGIN`, and leave `PRESENTATION_DEMO` unset. Set `PRESENTATION_DEMO=1` to keep a preview out of search results.
