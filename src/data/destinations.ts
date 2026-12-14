import type { ImageMetadata } from 'astro';
import sedonaPhoto from '../assets/posts/best-hikes-in-sedona/hero.jpg';
import devilsBridgePhoto from '../assets/posts/devils-bridge-trail/hero.jpg';
import timpanogosPhoto from '../assets/posts/mount-timpanogos/hero.jpg';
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
const published: Place[] = [
	{ name: 'Georgia', region: 'United States', image: sedonaPhoto, href: tagHref('Arizona') },
];

// Use these samples to preview layouts on the dev server.
const samplePhotos = [sedonaPhoto, timpanogosPhoto, devilsBridgePhoto];
const samplePlaces: [string, Region][] = [
	['Georgia', 'United States'],
	['Idaho', 'United States'],
	['Wyoming', 'United States'],
	['Alberta', 'Canada'],
	['Spain', 'Europe'],
	['Nicaragua', 'Mexico, Central America & Caribbean'],
	['St. Lucia', 'Mexico, Central America & Caribbean'],
	['Colombia', 'South America'],
];
const samples = samplePlaces.map(([name, region], index) => ({
	name,
	region,
	image: samplePhotos[index % samplePhotos.length],
	href: '#',
}));

const places = import.meta.env.DEV ? [...published, ...samples] : published;

// A region only appears once it has at least one place.
export const sections = REGIONS.map((region) => ({
	region,
	places: places
		.filter((place) => place.region === region)
		.sort((a, b) => a.name.localeCompare(b.name)),
})).filter((section) => section.places.length > 0);
