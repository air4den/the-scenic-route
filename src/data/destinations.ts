import type { ImageMetadata } from 'astro';
import hoochSunsetPhoto from '../assets/destinations/hooch-sunset-1.jpg';
import zionPhoto from '../assets/posts/narrows-top-down/zion-2.jpg';
import { tagHref } from '../lib/posts';

// Sections show on the page in this order.
const REGIONS = [
	'United States',
	'Canada',
	'Europe',
	'Mexico, Central America & Caribbean',
	'South America',
] as const;

type Region = (typeof REGIONS)[number];

interface Place {
	name: string;
	region: Region;
	image: ImageMetadata;
	href: string;
}

// Link each destination to a post or tag page.
const places: Place[] = [
	{ name: 'Georgia', region: 'United States', image: hoochSunsetPhoto, href: tagHref('Georgia') },
	{ name: 'Utah', region: 'United States', image: zionPhoto, href: tagHref('Utah') },
];

// A region only appears once it has at least one place.
export const sections = REGIONS.map((region) => ({
	region,
	places: places
		.filter((place) => place.region === region)
		.sort((a, b) => a.name.localeCompare(b.name)),
})).filter((section) => section.places.length > 0);
