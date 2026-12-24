import source from "../../../examples/MobileMenu.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Navigation/MobileMenu",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("MobileMenu") },
      // Rendered in its own frame: it needs the full page (sticky nav, menus, page layout or the URL).
      story: { inline: false, iframeHeight: 240 },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  // The menu only exists below 640px, so the canvas opens at phone width.
  globals: { viewport: { value: "phone", isRotated: false } },
  parameters: {
    docs: {
      description: {
        story: `${exampleNote(source)}\n\nThe menu appears only below 640px. This frame is wider, so it shows the desktop bar. Open the story in the canvas to see the menu at phone width.`,
      },
    },
  },
};
