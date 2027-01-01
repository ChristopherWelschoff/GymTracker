import { Check, Trash2 } from "lucide-react";
import { SetEntry } from "@/types/exercise";

type SetListProps = {
  sets: SetEntry[];
  onDelete: (id: string) => void;
};

export default function SetList({ sets, onDelete }: SetListProps) {
  return (
    <>
      {sets.map((set, index) => (
        <div
          key={set.id}
          className="flex items-center justify-between rounded-2xl bg-surface p-4"
        >
          <p className="text-muted">Satz {index + 1}</p>
          <p className="text-lg font-semibold">
            {set.weight} kg × {set.reps}
          </p>
          <div className="flex items-center gap-3">
            <Check className="text-accent" />
            <button
              type="button"
              aria-label={`Satz ${index + 1} löschen`}
              onClick={() => onDelete(set.id)}
              className="flex size-9 items-center justify-center rounded-lg text-muted active:scale-95"
            >
              <Trash2 className="size-5" />
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
