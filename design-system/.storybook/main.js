/** Storybook for the crews.blog design system. */
export default {
  framework: "@storybook/html-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.js"],
  addons: ["@storybook/addon-docs"],
  // Served at the site root, so the examples' ../brand/… and ../icons/… URLs resolve.
  staticDirs: [
    { from: "../brand", to: "/brand" },
    { from: "../icons", to: "/icons" },
    { from: "../fonts", to: "/fonts" },
    { from: "../giscus", to: "/giscus" },
    { from: "../og", to: "/og" },
  ],
  core: { disableTelemetry: true },
  // Sidebar order. Anything not listed falls back to alphabetical.
  storySorts: [
    {
      order: [
        "Introduction",
        "Implementing",
        "Foundations",
        ["Principles", "Typography", "Color", "Post content", "Surfaces and shape", "Interaction", "Layout", "Wordmark and iconography"],
        "Components",
        ["Navigation", "Post", "Content", "Lists", "Primitives"],
        "Pages",
        "Assets",
      ],
    },
  ],
};
