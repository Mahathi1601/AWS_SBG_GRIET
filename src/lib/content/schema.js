import { z } from 'zod';

const text = z.string().trim().min(1);
const id = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const https = z
  .url({ protocol: /^https$/ })
  .refine((value) => {
    const url = new URL(value);
    return !url.username && !url.password;
  }, 'URLs must not contain credentials');

const date = z.iso.date();
const instant = z.iso.datetime({ offset: true });
const mediaPath = text.regex(
  /^\/images\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:avif|webp|jpe?g|png)$/
);

const media = z.object({
  src: mediaPath,
  alt: text,
  caption: text,
  credit: text.optional(),
  width: z.int().positive(),
  height: z.int().positive(),
  variants: z
    .array(
      z.object({
        src: mediaPath,
        width: z.int().positive(),
      })
    )
    .optional(),
});

const editorial = {
  id,
  publication: z.enum(['draft', 'published']),
  reviewedOn: date,
};

export const schemas = {
  site: z.object({
    displayName: text,
    institutionName: text,
    institutionUrl: https,
    activeTerm: text.optional(),
    location: text.optional(),
    approvedContact: z
      .object({ email: z.email() })
      .or(z.object({ url: https }))
      .optional(),
    joinUrl: z.literal('').transform(() => undefined).or(https).optional(),
    resourceFallbackUrl: https.optional(),
    hero: media.optional(),
    socials: z
      .array(
        z.object({
          label: text,
          url: https,
        })
      )
      .default([]),
  }),

  pages: z.object({
    title: text,
    description: text,
    intro: text,
    mission: text.optional(),
    participation: text.optional(),
    activities: z
      .array(
        z.object({
          title: text,
          description: text,
        })
      )
      .default([]),
  }),

  events: z
    .object({
      ...editorial,
      title: text,
      summary: text,
      startAt: instant,
      endAt: instant,
      venueLabel: text,
      cover: media.pick({ src: true, alt: true, width: true, height: true }).optional(),
      topic: z.enum(['cloud', 'genai', 'serverless']).optional(),
      format: text.optional(),
      speaker: text.optional(),
      tags: z.array(text).default([]),
      mode: z.enum(['campus', 'online', 'hybrid']),
      scheduleState: z.enum(['scheduled', 'postponed', 'cancelled']),
      registrationState: z.enum(['open', 'closed', 'unavailable']),
      registrationUrl: https.optional(),
      closesAt: instant.optional(),
      recapUrl: https.optional(),
    })
    .superRefine((event, ctx) => {
      if (Date.parse(event.endAt) <= Date.parse(event.startAt)) {
        ctx.addIssue({
          code: 'custom',
          path: ['endAt'],
          message: 'End must follow start.',
        });
      }
      if (
        event.registrationState === 'open' &&
        (!event.registrationUrl ||
          !event.closesAt ||
          Date.parse(event.closesAt) > Date.parse(event.startAt))
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['registrationState'],
          message:
            'Open registration needs a URL and a deadline at or before the start.',
        });
      }
    }),

  resources: z.object({
    ...editorial,
    title: text,
    outcome: text,
    provider: text,
    url: https,
    format: text,
    level: z.enum(['beginner', 'intermediate', 'advanced']),
    order: z.int(),
    startOrder: z.int().min(1).max(3).optional(),
    prerequisites: text.optional(),
    accessNote: text.optional(),
  }),

  people: z.object({
    ...editorial,
    displayName: text,
    role: text,
    term: text,
    order: z.int(),
    remit: text.optional(),
    group: z.enum(['faculty', 'student-leadership', 'contributors']),
    portrait: media.optional(),
  }),

  albums: z.object({
    ...editorial,
    occasionTitle: text,
    date,
    photos: z.array(media).min(1),
    eventId: id.optional(),
  }),
};
