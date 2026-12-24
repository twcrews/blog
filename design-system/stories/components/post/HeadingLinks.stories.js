import source from "../../../examples/HeadingLinks.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Post/HeadingLinks",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("HeadingLinks") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
