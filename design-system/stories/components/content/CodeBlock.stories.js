import source from "../../../examples/CodeBlock.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Content/CodeBlock",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: [spec("CodeBlock"), `### Bar\n\n${spec("Bar")}`].join("\n\n") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
