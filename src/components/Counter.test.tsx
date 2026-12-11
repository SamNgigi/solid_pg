import { cleanup, render } from "@solidjs/testing-library";
import { captureArtifact, expectNoDiagnostics, expectRerunBudget } from "@solidjs/diagnostics";
import { afterEach, describe, expect, test } from "vite-plus/test";
import { page } from "vite-plus/test/browser";

import Counter from "./Counter";

afterEach(cleanup);

describe("<Counter />", () => {
  test("it increments on click", async () => {
    const { baseElement } = render(() => <Counter />);
    const screen = page.elementLocator(baseElement);
    const button = screen.getByRole("button");

    await expect.element(button).toHaveTextContent("Hi Five Count: 0");
    await button.click();
    await expect.element(button).toHaveTextContent("Hi Five Count: 1");
  });

  test("a click re-runs one scope and trips no diagnostic", async () => {
    // captureArtifact opens Solid's dev-mode channels around the scenario —
    // diagnostics (coded reactive anti-patterns) and attribution (which
    // scopes re-ran, and why) — and folds what they saw into one artifact.
    const { artifact } = await captureArtifact(
      async () => {
        const { baseElement } = render(() => <Counter />);
        const screen = page.elementLocator(baseElement);
        const button = screen.getByRole("button");
        await button.click();
        expect(button).toHaveTextContent("Clicks: 1");
      },
      { scenario: "counter-click" },
    );
    // Correctness gate: nothing fired. Each code maps to its repair in
    // node_modules/solid-js/skills/reactivity-diagnostics/SKILL.md.
    expectNoDiagnostics(artifact);
    // Granularity gate: one click re-runs exactly one scope — the button's
    // text binding — and nothing else. Raise the budget only with a reason;
    // `artifact.attribution.reruns` says what ran and what caused it.
    expectRerunBudget(artifact, 1);
  });
});
