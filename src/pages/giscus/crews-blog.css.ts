// The Giscus comment theme. Giscus fetches it from giscus.app, so the host must send
// Access-Control-Allow-Origin for this path (GitHub Pages does for every file).
import { designSystemFile } from '../../lib/static-file';

export const GET = () => designSystemFile('giscus/crews-blog.css');
