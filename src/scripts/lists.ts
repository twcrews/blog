// Filters, sorts, searches and paginates a post list in the browser.
//
// The design system expects a server to read the list's query string (?type=essay&tag=css
// &sort=oldest&page=2&q=…) and render the matching previews. This site is static, so
// every list page ships all of its previews and this script applies the same query
// string here instead, producing the markup the design system documents: checked
// filters, applied-filter chips, the result count, Pagination and EmptyState.
// Without JavaScript the page simply shows every post.

const FILTERS = ['type', 'tag', 'category'] as const;
type FilterName = (typeof FILTERS)[number];

const ARROW_LEFT =
	'<svg viewBox="0 0 20 20" aria-hidden="true"><line x1="17" y1="10" x2="4" y2="10"/><polyline points="9 5 4 10 9 15"/></svg>';
const ARROW_RIGHT =
	'<svg viewBox="0 0 20 20" aria-hidden="true"><line x1="3" y1="10" x2="16" y2="10"/><polyline points="11 5 16 10 11 15"/></svg>';
const CROSS =
	'<svg viewBox="0 0 20 20" aria-hidden="true"><line x1="5" y1="5" x2="15" y2="15"/><line x1="15" y1="5" x2="5" y2="15"/></svg>';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, html = '') {
	const node = document.createElement(tag);
	for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
	if (html) node.innerHTML = html;
	return node;
}

const plural = (n: number) => `${n} ${n === 1 ? 'post' : 'posts'}`;

/** The current address with some parameters changed or removed. */
function urlWith(params: URLSearchParams, change: (p: URLSearchParams) => void): string {
	const next = new URLSearchParams(params);
	change(next);
	const query = next.toString();
	return location.pathname + (query ? `?${query}` : '');
}

/** First, last, current and its neighbours; null marks a gap. */
function pageNumbers(current: number, total: number): (number | null)[] {
	const keep = new Set([1, total, current - 1, current, current + 1]);
	const out: (number | null)[] = [];
	for (let n = 1; n <= total; n++) {
		if (keep.has(n)) out.push(n);
		else if (out[out.length - 1] !== null) out.push(null);
	}
	return out;
}

export function initLists(): void {
	document.querySelectorAll<HTMLElement>('[data-list]').forEach(initList);
}

function initList(root: HTMLElement): void {
	const list = root.querySelector<HTMLElement>('.post-list');
	if (!list) return;
	const form = root.querySelector<HTMLFormElement>('form.list-controls');
	const items = Array.from(list.querySelectorAll<HTMLElement>(':scope > .post-preview'));
	const pageSize = Number(root.dataset.pageSize) || 10;
	const params = new URLSearchParams(location.search);

	// Only honor filters this page offers.
	const offered = (name: string, value: string) =>
		!!form?.querySelector(`input[type=checkbox][name="${name}"][value="${CSS.escape(value)}"]`);
	const picks = Object.fromEntries(
		FILTERS.map((name) => [name, params.getAll(name).filter((v) => offered(name, v))]),
	) as Record<FilterName, string[]>;
	const filtered = FILTERS.some((name) => picks[name].length > 0);

	const q = (params.get('q') ?? '').trim();
	const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
	const select = form?.querySelector<HTMLSelectElement>('select[name="sort"]');
	const sortOptions = select ? Array.from(select.options).map((o) => o.value) : ['newest'];
	const requested = params.get('sort') ?? '';
	const sort = sortOptions.includes(requested) ? requested : terms.length && sortOptions.includes('relevant') ? 'relevant' : 'newest';

	// Reflect the request in the form before CrewsBlog.initListControls summarizes it.
	form?.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((box) => {
		box.checked = picks[box.name as FilterName]?.includes(box.value) ?? false;
	});
	if (select) select.value = sort;
	const queryInput = form?.querySelector<HTMLInputElement>('input[name="q"]');
	if (queryInput) queryInput.value = q;

	// Search pages name the query in their title.
	const title = root.querySelector<HTMLElement>('[data-search-title]');
	if (title && q) {
		title.textContent = `“${q}”`;
		document.title = `“${q}” · ${document.title}`;
	}

	// Filter.
	const text = (item: HTMLElement, selector: string) => item.querySelector(selector)?.textContent?.toLowerCase() ?? '';
	const matches = items.filter((item) => {
		const d = item.dataset;
		if (picks.type.length && !picks.type.includes(d.type ?? '')) return false;
		if (picks.category.length && !picks.category.includes(d.category ?? '')) return false;
		if (picks.tag.length && !(d.tags ?? '').split(' ').some((t) => picks.tag.includes(t))) return false;
		const haystack = d.search ?? '';
		return terms.every((t) => haystack.includes(t));
	});

	// Sort.
	const date = (item: HTMLElement) => item.dataset.date ?? '';
	const score = (item: HTMLElement) =>
		terms.reduce(
			(sum, t) =>
				sum + (text(item, '.post-preview-title').includes(t) ? 3 : 0) + (text(item, '.post-preview-dek').includes(t) ? 2 : 0) + 1,
			0,
		);
	matches.sort((a, b) => {
		if (sort === 'oldest') return date(a).localeCompare(date(b));
		if (sort === 'relevant') return score(b) - score(a) || date(b).localeCompare(date(a));
		return date(b).localeCompare(date(a));
	});

	// Paginate.
	const pages = Math.max(1, Math.ceil(matches.length / pageSize));
	const page = Math.min(pages, Math.max(1, Number.parseInt(params.get('page') ?? '1', 10) || 1));
	const shown = matches.slice((page - 1) * pageSize, page * pageSize);
	items.forEach((item) => item.remove());
	list.append(...shown);

	// The homepage drops its featured post after page 1.
	if (page > 1) document.querySelector('.featured-post')?.remove();

	const count = root.querySelector('[data-count]');
	if (count) count.textContent = plural(matches.length);

	if (form && filtered) form.append(appliedRow(params, picks, form));

	if (matches.length === 0) {
		list.replaceWith(emptyState(params, filtered, terms.length > 0));
		return;
	}
	if (pages > 1) list.after(pagination(params, page, pages, sort === 'newest'));
}

/** The removable chips for each picked value, then "Clear all". */
function appliedRow(params: URLSearchParams, picks: Record<FilterName, string[]>, form: HTMLFormElement): HTMLElement {
	const row = el('div', { class: 'list-applied' });
	const chips = el('ul', { 'aria-label': 'Applied filters' });
	for (const name of FILTERS) {
		for (const value of picks[name]) {
			const box = form.querySelector(`input[name="${name}"][value="${CSS.escape(value)}"]`);
			const label = box?.parentElement?.textContent?.trim() ?? value;
			const filterLabel = name[0].toUpperCase() + name.slice(1);
			const href = urlWith(params, (p) => {
				const rest = p.getAll(name).filter((v) => v !== value);
				p.delete(name);
				rest.forEach((v) => p.append(name, v));
				p.delete('page');
			});
			const chip = el('a', { class: 'filter-chip', href, 'aria-label': `Remove filter: ${filterLabel} ${label}` }, CROSS);
			chip.prepend(label);
			const li = el('li');
			li.append(chip);
			chips.append(li);
		}
	}
	row.append(chips, el('a', { class: 'list-clear', href: clearFilters(params) }, 'Clear all'));
	return row;
}

/** The list without any filters, keeping the search and sort. */
function clearFilters(params: URLSearchParams): string {
	return urlWith(params, (p) => {
		FILTERS.forEach((name) => p.delete(name));
		p.delete('page');
	});
}

function emptyState(params: URLSearchParams, filtered: boolean, searched: boolean): HTMLElement {
	const text =
		searched && filtered
			? 'Nothing matches your search and filters. Try different words, or remove a filter or two.'
			: searched
				? 'Nothing matches your search. Try different or fewer words.'
				: 'Nothing matches these filters. Try removing one or two.';
	const section = el('section', { class: 'empty-state', 'aria-live': 'polite' });
	section.append(el('h2', { class: 'empty-state-title' }, 'No posts found'), el('p', { class: 'empty-state-text' }, text));
	const actions = el('ul', { class: 'empty-state-actions' });
	const action = (href: string, label: string) => {
		const li = el('li');
		li.append(el('a', { class: 'button', href }, label));
		actions.append(li);
	};
	if (filtered) action(clearFilters(params), 'Clear all filters');
	action('/', 'Browse the latest posts');
	section.append(actions);
	return section;
}

function pagination(params: URLSearchParams, page: number, pages: number, newestFirst: boolean): HTMLElement {
	const nav = el('nav', { class: 'pagination', 'aria-label': 'Pages' });
	const href = (n: number) => urlWith(params, (p) => (n === 1 ? p.delete('page') : p.set('page', String(n))));
	const [prevLabel, nextLabel] = newestFirst ? ['Newer', 'Older'] : ['Previous', 'Next'];

	const step = (n: number, enabled: boolean, cls: string, rel: string, html: string) =>
		enabled
			? el('a', { class: `pagination-step ${cls}`, href: href(n), rel }, html)
			: el('span', { class: `pagination-step ${cls}`, 'aria-disabled': 'true' }, html);

	const numbers = el('ol');
	for (const n of pageNumbers(page, pages)) {
		const li = el('li');
		if (n === null) li.append(el('span', { class: 'pagination-gap', 'aria-hidden': 'true' }, '…'));
		else if (n === page) li.append(el('span', { 'aria-current': 'page', 'aria-label': `Page ${n}, current page` }, String(n)));
		else li.append(el('a', { href: href(n), 'aria-label': `Page ${n}` }, String(n)));
		numbers.append(li);
	}

	nav.append(
		step(page - 1, page > 1, 'pagination-prev', 'prev', ARROW_LEFT + prevLabel),
		numbers,
		el('span', { class: 'pagination-status' }, `Page ${page} of ${pages}`),
		step(page + 1, page < pages, 'pagination-next', 'next', nextLabel + ARROW_RIGHT),
	);
	return nav;
}
