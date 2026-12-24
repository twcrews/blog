import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "crews.blog design system",
    colorPrimary: "#000000",
    colorSecondary: "#0088FF",
    appBorderRadius: 4,
    inputBorderRadius: 4,
  }),
});
