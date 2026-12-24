import source from "../../../examples/RelatedPosts.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Post/RelatedPosts",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("RelatedPosts") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
