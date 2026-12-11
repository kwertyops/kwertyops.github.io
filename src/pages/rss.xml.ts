import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { sections, getEntries, displayTitle, url, site, type Section } from '../site';

// One feed for the whole site: the 50 most recent posts of every kind.
export async function GET(context: APIContext) {
	const all = (await Promise.all((Object.keys(sections) as Section[]).map(getEntries))).flat();
	const latest = all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()).slice(0, 50);

	return rss({
		title: site.title,
		description: site.tagline,
		site: context.site!,
		items: latest.map((entry) => ({
			title: displayTitle(entry),
			pubDate: entry.data.pubDate,
			link: url(entry),
			content: [
				entry.data.sourceUrl ? `<p><a href="${entry.data.sourceUrl}">${entry.data.sourceUrl}</a></p>` : '',
				entry.rendered?.html ?? '',
			].join(''),
		})),
	});
}
