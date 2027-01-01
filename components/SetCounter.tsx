import { Minus, Plus } from "lucide-react";

type CounterProps = {
  text: string;
  counter: number;
  increaseCounter: () => void;
  decreaseCounter: () => void;
};

export default function Counter({
  text,
  counter,
  increaseCounter,
  decreaseCounter: descreaseCounter,
}: CounterProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{text}</span>
      <div className="flex items-center gap-3">
        <button
          onClick={descreaseCounter}
          className="flex size-11 items-center justify-center rounded-xl bg-border"
        >
          <Minus className="size-5" />
        </button>
        <p className="min-w-20 text-center text-3xl font-bold">{counter}</p>
        <button
          onClick={increaseCounter}
          className="flex size-11 items-center justify-center rounded-xl bg-border"
        >
          <Plus className="size-5" />
        </button>
      </div>
    </div>
  );
}
