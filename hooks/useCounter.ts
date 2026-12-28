import { useState } from "react";

type UseCounterOptions = {
  initial: number;
  step: number;
  min: number;
};

export function useCounter({ initial, step, min }: UseCounterOptions) {
  const [value, setValue] = useState(initial);

  function increase() {
    setValue((prev) => prev + step);
  }

  function decrease() {
    setValue((prev) => Math.max(min, prev - step));
  }

  function reset() {
    setValue(initial);
  }

  return { value, increase, decrease, reset };
}
