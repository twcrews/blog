import source from "../../../examples/InlineElements.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Content/InlineElements",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("InlineElements") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
