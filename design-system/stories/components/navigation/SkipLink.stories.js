import source from "../../../examples/SkipLink.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Navigation/SkipLink",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("SkipLink") },
      // Rendered in its own frame: it needs the full page (sticky nav, menus, page layout or the URL).
      story: { inline: false, iframeHeight: 200 },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
