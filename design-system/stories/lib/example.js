/**
 * Renders one of the design system's example pages (examples/*.html) as a story.
 *
 * The examples are the tested reference, so stories render them as they are instead of
 * copying their markup. The page's own CSS and JS are already loaded by the preview, so
 * <link> and external <script> tags are dropped. Inline <style> is kept, and inline
 * scripts run once the markup is in the document, as they would on the page.
 */
export function renderExample(source) {
  const doc = new DOMParser().parseFromString(source, "text/html");
  const root = document.createElement("div");
  root.className = "ds-example";

  doc.head.querySelectorAll("style").forEach((style) => root.append(document.importNode(style, true)));
  doc.body.childNodes.forEach((node) => root.append(document.importNode(node, true)));

  const scripts = [];
  root.querySelectorAll("script").forEach((script) => {
    if (!script.src) scripts.push(script.textContent);
    script.remove();
  });

  runWhenMounted(root, () => scripts.forEach((code) => new Function(code)()));
  return root;
}

/** The note in an example's opening comment, minus the boilerplate, for the story description. */
export function exampleNote(source) {
  const match = source.match(/<!--\s*([\s\S]*?)\s*-->/);
  if (!match) return "";
  return match[1]
    .replace(/\s*Working reference markup;.*$/s, "")
    .replace(/^[A-Za-z]+\.\s*/, "")
    .trim();
}

function runWhenMounted(node, callback, framesLeft = 120) {
  if (node.isConnected) callback();
  else if (framesLeft > 0) requestAnimationFrame(() => runWhenMounted(node, callback, framesLeft - 1));
}
