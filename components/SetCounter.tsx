import { Minus, Plus } from "lucide-react";

type SetCounterProps = {
  text: string;
  counter: number;
};

export default function Counter({ text, counter }: SetCounterProps) {
  return (
    <div className="mt-6 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
      <div className="flex items-center justify-between">
        <span className="text-muted">{text}</span>
        <div className="flex items-center gap-3">
          <button className="flex size-11 items-center justify-center rounded-xl bg-border">
            <Minus className="size-5" />
          </button>
          <p className="min-w-20 text-center text-3xl font-bold">{counter}</p>
          <button className="flex size-11 items-center justify-center rounded-xl bg-border">
            <Plus className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
