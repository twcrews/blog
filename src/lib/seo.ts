// Share images and structured data for search engines and link previews.
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/** An image for og:image or JSON-LD: an absolute URL and its real size. */
export interface ShareImage {
	url: string;
	width: number;
	height: number;
	alt?: string;
}

/**
 * Crop an image to an aspect ratio (width / height), at most `maxWidth` wide.
 * Sharp never enlarges, so the crop is sized to fit inside the source and the
 * reported size always matches the file.
 */
export async function cropImage(src: ImageMetadata, ratio: number, site: URL, maxWidth = 1200): Promise<ShareImage> {
	const width = Math.floor(Math.min(maxWidth, src.width, src.height * ratio));
	const height = Math.round(width / ratio);
	const image = await getImage({ src, width, height, fit: 'cover', format: 'jpg' });
	return { url: new URL(image.src, site).href, width, height };
}

/** JSON-LD as a string that is safe inside <script>. */
export function jsonLd(data: object): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}
