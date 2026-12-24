// Serves a file from the design system at a fixed URL, so the site never keeps a copy.
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const TYPES: Record<string, string> = {
	'.css': 'text/css; charset=utf-8',
	'.ico': 'image/x-icon',
	'.png': 'image/png',
	'.svg': 'image/svg+xml',
	'.webmanifest': 'application/manifest+json',
};

/** An endpoint response for a file under design-system/. Builds run from the project root. */
export async function designSystemFile(path: string): Promise<Response> {
	const body = await readFile(join(process.cwd(), 'design-system', path));
	return new Response(body, { headers: { 'Content-Type': TYPES[extname(path)] ?? 'application/octet-stream' } });
}
