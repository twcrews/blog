/** Helpers for showing tokens.json, the source of tokens.css. */
import tokens from "../../tokens.json";

export { tokens };

const colors = new Map(tokens.color.tokens.map((t) => [t.name, t]));

/** A color token's hex value in one theme, following {references}. */
export function colorValue(name, theme) {
  const value = colors.get(name).value[theme];
  const ref = value.match(/^\{(.+)\}$/);
  return ref ? colorValue(ref[1], theme) : value;
}

/** The reference a color token points at, if it is an alias. */
export function colorAlias(name) {
  const { light, dark } = colors.get(name).value;
  const ref = (v) => (v.match(/^\{(.+)\}$/) || [])[1];
  if (ref(light) && ref(light) === ref(dark)) return ref(light);
  return null;
}

export const colorGroups = [
  { title: "Text and backgrounds", match: (n) => n.startsWith("color-") && !/hover|press|accent/.test(n) },
  { title: "Interaction", match: (n) => /hover|press/.test(n) },
  { title: "Category accents", match: (n) => n === "color-accent" || /^accent-(technology|religion|lifestyle|sports|culture|politics)$/.test(n) },
  { title: "Accent palette", match: (n) => n.startsWith("accent-") && !/^accent-(technology|religion|lifestyle|sports|culture|politics)$/.test(n) },
].map((group) => ({ ...group, tokens: tokens.color.tokens.filter((t) => group.match(t.name)) }));

/** Inline style for a type token, as a React style object. */
export function typeStyle(style, group) {
  const family = tokens.type.families[style.family || group.family];
  return {
    fontFamily: family,
    fontSize: style.fontSize,
    lineHeight: style.lineHeight,
    fontWeight: style.fontWeight,
    fontStyle: style.fontStyle || "normal",
    letterSpacing: style.letterSpacing || "normal",
    color: "var(--color-title)",
    margin: 0,
  };
}

/** A one-line description of a type token's settings. */
export function typeSummary(style, group) {
  const family = (style.family || group.family);
  const name = tokens.type.families[family].split(",")[0].replaceAll('"', "");
  return [name, style.fontWeight, style.fontStyle === "italic" ? "italic" : null, style.fontSize, `/ ${style.lineHeight}`, style.letterSpacing]
    .filter(Boolean)
    .join(" ");
}
