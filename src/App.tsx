import { Title } from "@solidjs/meta";
import { Loading } from "solid-js";
import { paths, Router } from "./router";
import "./App.css";
import { appStyles } from "./app.recipe";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <div class={appStyles().body}>
            <Title>Solid App</Title>
            <nav class={appStyles().nav}>
              <a href={paths()} class={appStyles().navLink}>
                Home
              </a>
              <a href={paths.users()} class={appStyles().navLink}>
                Users
              </a>
            </nav>
            <Loading fallback={<main class={appStyles().main}>Loading…</main>}>
              {props.children}
            </Loading>
          </div>
        </>
      )}
    </Router>
  );
}
