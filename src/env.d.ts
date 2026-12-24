// The design system's script (design-system/js/crews-blog.js) sets window.CrewsBlog.
interface Window {
	CrewsBlog: {
		initNav(nav: Element | null): unknown;
		initPrint(): void;
		initCode(root?: Element): void;
		initHeadingLinks(root?: Element): void;
		initFeaturedQuote(root?: Element): void;
		initRandomPost(root?: Element): void;
		initListControls(form: HTMLFormElement): void;
	};
}
