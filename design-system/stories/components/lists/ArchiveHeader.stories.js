import source from "../../../examples/ArchiveHeader.html?raw";
import { renderExample, exampleNote } from "../../lib/example.js";
import { spec } from "../../lib/spec.js";

export default {
  title: "Components/Lists/ArchiveHeader",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: { component: spec("ArchiveHeader") },
    },
  },
};

export const Example = {
  render: () => renderExample(source),
  parameters: { docs: { description: { story: exampleNote(source) } } },
};
