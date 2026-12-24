import source from "../../../examples/FeaturedQuote.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Post/FeaturedQuote",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("FeaturedQuote") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
