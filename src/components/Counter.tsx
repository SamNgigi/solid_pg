import { createSignal } from "solid-js";
import { btn } from "@/app.recipe";
import IconHand from "~icons/lucide/hand";

export default function Counter() {
  const [count, setCount] = createSignal(0);
  return (
    <button class={btn} onClick={() => setCount(count() + 1)} type="button">
      <span>Hi Five Count: {count()}</span>
      <span>
        <IconHand />
      </span>
    </button>
  );
}
