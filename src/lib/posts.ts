import { getCollection } from 'astro:content';

export async function getPosts() {
	return (await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
}

export function slugify(text: string) {
	return text
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function tagHref(tag: string) {
	return `/tag/${slugify(tag)}/`;
}
