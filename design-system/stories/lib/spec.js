/**
 * Reads sections out of DESIGN.md, so the docs pages show the spec itself, never a copy.
 * A section is a level-two heading and everything up to the next level-one or level-two heading.
 */
import design from "../../DESIGN.md?raw";

const sections = new Map();
{
  let name = null;
  let body = [];
  let fenced = false;
  const close = () => { if (name) sections.set(name, body.join("\n").trim()); };
  for (const line of design.split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const heading = !fenced && line.match(/^(#{1,2}) (.+)$/);
    if (heading) {
      close();
      name = heading[1] === "##" ? heading[2].trim() : null;
      body = [];
    } else if (name) {
      body.push(line);
    }
  }
  close();
}

/** One section's body, without its heading. Throws if the heading is missing, so a renamed section fails loudly. */
export function spec(name) {
  if (!sections.has(name)) throw new Error(`DESIGN.md has no "## ${name}" section`);
  return sections.get(name);
}

/** The text before the first section: the system's one-line summary. */
export const summary = design.split(/\n## /)[0].replace(/^# .*\n/, "").trim();
