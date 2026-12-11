import { getCollection, type CollectionEntry } from 'astro:content';

export const site = {
	title: 'kwertyops',
	description: '',
	author: 'Andrew Hannum',
	tagline: 'professor of cs ⋅ musician',
};

// Icon paths are 24x24 (Material Design Icons / Remix Icon).
export const socialLinks = [
	{
		name: 'GitHub',
		href: 'https://github.com/kwertyops',
		icon: 'M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2',
	},
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/in/andrew-hannum-24488058/',
		icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z',
	},
	{
		name: 'Bluesky',
		href: 'https://bsky.app/profile/kwertyops.bsky.social',
		icon: 'M12 11.388c-.906-1.761-3.372-5.044-5.665-6.662c-2.197-1.55-3.034-1.283-3.583-1.033C2.116 3.978 2 4.955 2 5.528c0 .575.315 4.709.52 5.4c.68 2.28 3.094 3.05 5.32 2.803c-3.26.483-6.157 1.67-2.36 5.898c4.178 4.325 5.726-.927 6.52-3.59c.794 2.663 1.708 7.726 6.444 3.59c3.556-3.59.977-5.415-2.283-5.898c2.225.247 4.64-.523 5.319-2.803c.205-.69.52-4.825.52-5.399c0-.575-.116-1.55-.752-1.838c-.549-.248-1.386-.517-3.583 1.033c-2.293 1.621-4.76 4.904-5.665 6.664',
	},
	{
		name: 'email',
		href: 'mailto:andrew.hannum@gmail.com',
		icon: 'M20 8l-8 5l-8-5V6l8 5l8-5m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2',
	},
	{
		name: 'rss',
		href: '/rss.xml',
		icon: 'M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20C5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27zm0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93z',
	},
];

// Each section is a content collection; its key is both the collection
// name and the URL prefix.
export const sections = {
	music: { title: 'Music', description: 'Listen to my music', list: 'full' },
	clipping: { title: 'Clippings', description: 'Things I have read and wanted to keep', list: 'full' },
	blog: { title: 'Feed', description: 'Posts from around the web', list: 'full' },
	projects: { title: 'Projects', description: 'Papers and projects', list: 'preview' },
} as const;

export type Section = keyof typeof sections;
export type Entry = CollectionEntry<Section>;
export type Post = CollectionEntry<'music' | 'clipping' | 'blog'>;

export const nav = [
	{ title: 'Home', path: '/' },
	{ title: 'Music', path: '/music' },
	{ title: 'Clippings', path: '/clipping' },
	{ title: 'Feed', path: '/blog' },
	{ title: 'Projects', path: '/projects' },
];

/** Published entries of a section, newest first. Drafts show only in dev. */
export async function getEntries(section: Section): Promise<Entry[]> {
	const entries: Entry[] = await getCollection(section, ({ data }) => import.meta.env.DEV || !data.draft);
	return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const url = (entry: Entry) => `/${entry.collection}/${entry.id}/`;

/** The title as displayed, prefixed with the kind of post (from its folder). */
export function displayTitle(entry: Entry): string {
	if (entry.collection === 'projects') return entry.data.title;
	const { title = '', author, platform } = entry.data as Post['data'];
	const kind = entry.id.split('/')[0];
	const by = author ? ` (${author})` : '';
	switch (`${entry.collection}/${kind}`) {
		case 'clipping/web': return `clippings > ${title}`;
		case 'clipping/books': return `books > ${title}${by}`;
		case 'music/audio': return `music/audio > ${title}${by}`;
		case 'music/video': return `music/video > ${title}`;
		case 'blog/social': return `social/${platform}`;
		default: return title;
	}
}

export function formatDate(date: Date, long = false) {
	return date.toLocaleDateString('en-GB', {
		day: 'numeric',
		month: long ? 'long' : 'short',
		year: 'numeric',
		timeZone: 'UTC',
	});
}
