import source from "../../../examples/Pagination.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Lists/Pagination",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("Pagination") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
