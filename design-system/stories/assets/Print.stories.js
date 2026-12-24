import source from "../../examples/Print.html?raw";
import { renderExample, exampleNote } from "../lib/example.js";
import { spec } from "../lib/spec.js";

export default {
  title: "Assets/Print",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("Print") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
