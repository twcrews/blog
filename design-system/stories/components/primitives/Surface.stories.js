import source from "../../../examples/Surface.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Primitives/Surface",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("Surface") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
