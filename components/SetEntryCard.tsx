import { SetEntry } from "@/types/exercise";
import Counter from "./SetCounter";
import { useCounter } from "@/hooks/useCounter";

type SetEntryCardProps = {
  currentSets: SetEntry[];
  reps: ReturnType<typeof useCounter>;
  weight: ReturnType<typeof useCounter>;
};

export default function SetEntryCard({
  currentSets,
  reps,
  weight,
}: SetEntryCardProps) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border-2 border-accent bg-surface p-4">
      <p className="font-semibold text-accent">Satz {currentSets.length + 1}</p>
      <Counter
        text="Gewicht in kg"
        counter={weight.value}
        increaseCounter={weight.increase}
        descreaseCounter={weight.decrease}
      />
      <Counter
        text="Wiederh."
        counter={reps.value}
        increaseCounter={reps.increase}
        descreaseCounter={reps.decrease}
      />
    </div>
  );
}
