import source from "../../../examples/ListControls.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Lists/ListControls",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("ListControls") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
