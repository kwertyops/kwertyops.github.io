import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Content lives in /content at the repo root. Each collection's folder name
// is also its URL prefix, and each file name (minus .md) is its slug.

const date = z.coerce.date();

const embed = z.discriminatedUnion('type', [
	z.object({ type: z.literal('youtube'), id: z.string() }),
	z.object({ type: z.literal('bandcamp'), id: z.string(), height: z.number() }),
	z.object({ type: z.literal('bluesky'), uri: z.string(), cid: z.string() }),
]);

const post = z.object({
	title: z.string().optional(),
	pubDate: date,
	sourceUrl: z.string().optional(),
	author: z.string().optional(), // book author, band, ...
	platform: z.string().optional(), // feed posts: hackernews, reddit, ...
	embed: embed.optional(),
	draft: z.boolean().default(false),
});

const project = z.object({
	title: z.string(),
	description: z.string().default(''), // venue, eg "NeuroImage 325 (2026)"
	pubDate: date,
	sourceUrl: z.string().optional(),
	authors: z.string().optional(),
	draft: z.boolean().default(false),
});

const posts = (base: string) =>
	defineCollection({ loader: glob({ pattern: '**/*.md', base }), schema: post });

export const collections = {
	music: posts('./content/music'),
	clipping: posts('./content/clipping'),
	blog: posts('./content/blog'),
	projects: defineCollection({
		loader: glob({ pattern: '**/*.md', base: './content/projects' }),
		schema: project,
	}),
};
