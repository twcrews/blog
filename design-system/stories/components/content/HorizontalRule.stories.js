import source from "../../../examples/HorizontalRule.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Content/HorizontalRule",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("HorizontalRule") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
