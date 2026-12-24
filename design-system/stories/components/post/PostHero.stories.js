import source from "../../../examples/PostHero.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Post/PostHero",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("PostHero") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
