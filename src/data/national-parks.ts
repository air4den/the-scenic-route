import type { ImageMetadata } from 'astro';
import zion from '../assets/posts/narrows-top-down/zion-2.jpg';

interface Park {
	name: string;
	image: ImageMetadata;
	href: string;
}

// Choose each park tile's destination here.
const published: Park[] = [
	{ name: 'Zion National Park', image: zion, href: '/tag/zion-national-park/' },
];

export const parks = published.sort((a, b) => a.name.localeCompare(b.name));
