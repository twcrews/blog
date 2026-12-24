import source from "../../../examples/PostHeader.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Post/PostHeader",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("PostHeader") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
