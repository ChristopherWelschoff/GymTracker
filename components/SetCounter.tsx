import { Minus, Plus } from "lucide-react";

type SetCounterProps = {
  text: string;
  counter: number;
  increaseCounter: () => void;
  decreaseCounter: () => void;
};

export default function SetCounter({
  text,
  counter,
  increaseCounter,
  decreaseCounter,
}: SetCounterProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted">{text}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`${text} verringern`}
          onClick={decreaseCounter}
          className="flex size-11 items-center justify-center rounded-xl bg-border"
        >
          <Minus className="size-5" />
        </button>
        <p className="min-w-20 text-center text-3xl font-bold">{counter}</p>
        <button
          type="button"
          aria-label={`${text} erhöhen`}
          onClick={increaseCounter}
          className="flex size-11 items-center justify-center rounded-xl bg-border"
        >
          <Plus className="size-5" />
        </button>
      </div>
    </div>
  );
}
