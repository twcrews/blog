// The design system's real files, loaded exactly as the site loads them.
import "../css/tokens.css";
import "../css/crews-blog.css";
import "../js/crews-blog.js";
// Storybook-only helpers. Nothing here belongs on the site.
import "./preview.css";
import { addons } from "storybook/preview-api";

// Forces a theme the same way a page would: data-theme on <html>. "system" leaves it unset.
function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  else delete root.dataset.theme;
}

// Docs-only pages run no decorators, so follow the toolbar through the globals events as well.
const channel = addons.getChannel();
channel.on("setGlobals", ({ globals }) => applyTheme(globals?.theme));
channel.on("globalsUpdated", ({ globals }) => applyTheme(globals?.theme));

/** @type { import('@storybook/html-vite').Preview } */
export default {
  globalTypes: {
    theme: {
      description: "Color theme. System follows prefers-color-scheme, as the site does.",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "system", title: "System", icon: "browser" },
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "system" },
  decorators: [
    (story, { globals }) => {
      applyTheme(globals.theme);
      return story();
    },
  ],
  parameters: {
    layout: "fullscreen",
    backgrounds: { disable: true },
    viewport: {
      options: {
        phone: { name: "Phone (375px)", styles: { width: "375px", height: "812px" }, type: "mobile" },
        breakpoint: { name: "Breakpoint (640px)", styles: { width: "640px", height: "900px" }, type: "tablet" },
        tablet: { name: "Tablet (834px)", styles: { width: "834px", height: "1112px" }, type: "tablet" },
        desktop: { name: "Desktop (1280px)", styles: { width: "1280px", height: "900px" }, type: "desktop" },
      },
    },
    // Stories render fixed example pages, so these panels would always be empty.
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { toc: { headingSelector: "h2, h3" } },
  },
};
