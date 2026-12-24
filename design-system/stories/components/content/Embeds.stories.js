import source from "../../../examples/Embeds.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Content/Embeds",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("Embeds") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
