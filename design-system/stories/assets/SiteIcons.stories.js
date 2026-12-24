import source from "../../examples/SiteIcons.html?raw";
import { renderExample, exampleNote } from "../lib/example.js";
import { spec } from "../lib/spec.js";

export default {
  title: "Assets/SiteIcons",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("SiteIcons") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
