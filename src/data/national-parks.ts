import type { ImageMetadata } from 'astro';
import devilsBridgePhoto from '../assets/directories/devils-bridge.jpg';
import sedonaPhoto from '../assets/directories/sedona.jpg';
import timpanogosPhoto from '../assets/posts/mount-timpanogos/hero.jpg';

interface Park {
	name: string;
	image: ImageMetadata;
	href: string;
}

// Link each park to a post or tag page when it has published coverage.
const published: Park[] = [];

// Use these samples to preview layouts on the dev server.
const samplePhotos = [sedonaPhoto, devilsBridgePhoto, timpanogosPhoto];
const samples = [
	'Arches',
	'Bryce Canyon',
	'Canyonlands',
	'Grand Canyon',
	'Grand Teton',
	'White Sands',
	'Yosemite',
].map((name, index) => ({
	name,
	image: samplePhotos[index % samplePhotos.length],
	href: '#',
}));

export const parks = [...published, ...(import.meta.env.DEV ? samples : [])].sort((a, b) =>
	a.name.localeCompare(b.name),
);
