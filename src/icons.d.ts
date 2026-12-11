declare module "~icons/*" {
  import type { Component, JSX } from "solid-js";
  const component: Component<JSX.SVGAttributes<SVGElement>> & { class?: string };
  export default component;
}
