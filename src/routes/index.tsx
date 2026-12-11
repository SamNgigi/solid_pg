import { Title } from "@solidjs/meta";
import Counter from "../components/Counter";
import logo from "../logo.svg";
import { appStyles } from "@/app.recipe";
import { css } from "@/styled-system/css";

export default function Home() {
  return (
    <main class={appStyles().main}>
      <Title>Home - Solid App</Title>
      <img src={logo} class={appStyles().logo} alt="Solid logo" />

      <h1 class={css({ fontSize: "7xl", m: "2", fontWeight: "semibold" })}>Hello Solid!</h1>
      <Counter />
      <p>
        Edit <code>src/routes/index.tsx</code> and save to reload.
      </p>
      <a
        href="https://v2.solidjs.com/"
        class={appStyles().link}
        target="_blank"
        rel="noopener noreferrer"
      >
        Learn Solid
      </a>
    </main>
  );
}
