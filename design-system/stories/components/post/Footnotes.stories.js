import source from "../../../examples/Footnotes.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Post/Footnotes",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("Footnotes") },
      // Rendered in its own frame: it needs the full page (sticky nav, menus, page layout or the URL).
      story: { inline: false, iframeHeight: 540 },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
