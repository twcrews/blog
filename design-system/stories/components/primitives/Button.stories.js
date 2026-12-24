import source from "../../../examples/Button.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Primitives/Button",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("Button") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
