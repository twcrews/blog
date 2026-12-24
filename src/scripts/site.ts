// Starts the design system's behavior on every page. Each call is safe on pages
// without the component it targets.
import '@crews-blog/design-system/js/crews-blog.js';
import { initLists } from './lists';

const CrewsBlog = window.CrewsBlog;

CrewsBlog.initNav(document.querySelector('.site-nav'));
CrewsBlog.initPrint();
CrewsBlog.initCode();
CrewsBlog.initHeadingLinks();
CrewsBlog.initFeaturedQuote();
CrewsBlog.initRandomPost();

// Apply the address bar's filters first, so the controls summarize the right picks.
initLists();
document.querySelectorAll<HTMLFormElement>('form.list-controls').forEach((form) => CrewsBlog.initListControls(form));
