import source from "../../../examples/PostPreview.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Lists/PostPreview",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("PostPreview") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
