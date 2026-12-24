import source from "../../../examples/Blockquote.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Content/Blockquote",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("Blockquote") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
