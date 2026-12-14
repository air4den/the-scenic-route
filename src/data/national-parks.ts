import type { ImageMetadata } from 'astro';

interface Park {
	name: string;
	image: ImageMetadata;
	href: string;
}

// Link each park to a post or tag page when it has published coverage.
const published: Park[] = [];

export const parks = published.sort((a, b) => a.name.localeCompare(b.name));
