# Travel blog statement of intent

## Purpose

Create a personal travel blog that documents the places I go and the things I love doing. My photography connects the blog to my Instagram and gives readers a feel for a place. Friends, followers, and travelers can use the blog to discover destinations or plan their own trips.

## What I’ll publish

Most posts will be roundups like “Best Things to Do in Antigua” or “Best Hikes in Sedona.” I’ll also publish individual trail guides, photo-heavy posts, and practical travel advice. The blog has room for city sightseeing, outdoor trips, travel and life tips, gear and equipment, and posts about my travel credit card setup or how cards compare.

Possible first posts include an Acatenango hike guide, things to do in Antigua and on Ometepe Island, a Sedona hikes roundup, individual guides to Devil’s Bridge and Mount Timpanogos, and a guide to backpacking the Narrows in Zion National Park.

## How readers browse

- The homepage uses a photo grid with a mix of featured posts and tags. Clear labels tell readers whether they’re opening an article or browsing a topic.
- The header has simple dropdowns for Destinations, Activities, and National Park Sites. These menus surface relevant tags, and National Park Sites also links to the dedicated A–Z index.
- Every article has one URL under `/posts/`. Tag pages under `/tags/` are generated from published posts and can start with a single article.
- A post appears on a tag page when I explicitly assign that tag in its Markdown. An Antigua guide can carry both `Antigua` and `Guatemala`. A Devil’s Bridge guide can carry `Sedona`, `Hiking`, and `Arizona` if I want it to appear in all three.
- Roundups and individual guides link where it helps the reader. A “Best Hikes in Sedona” roundup can link to the Devil’s Bridge guide for the full trail details. General travel or gear posts can use topic tags without a place tag.

The separate ways to browse by place and activity are inspired by [The Mandagies](https://www.themandagies.com/).

## National Park Sites

A dedicated page shows an alphabetical photo grid of National Park Service sites I’ve visited and written about. This includes national parks, national monuments, national recreation areas, and other NPS designations. A site gets a card once I publish coverage of it, whether in a dedicated guide or a roundup. Each card leads to published coverage.

## Writing and reading experience

Use Astro with Markdown as the default writing format. Keep the title, hero image, and tags with the post so publishing a new article also makes it available on the appropriate tag pages.

Open posts with a large hero photo and an overlaid title. Keep the body text centered with generous margins. On desktop, longer articles have a sticky table of contents beside the text so readers can jump between sections while scrolling. Photo-heavy posts have room to give the images more space.

The hero treatment takes inspiration from the [Saint Lucia Tourism Authority’s Places to Visit page](https://stlucia.org/en/places-to-visit/).

## Scope

This phase defines the content structure, publishing workflow, and reading experience. The site plan and Astro implementation follow from this document.
