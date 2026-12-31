import { SetEntry } from "@/types/exercise";

type LastSetsProps = {
  lastSets: SetEntry[];
};

export default function LastSets({ lastSets }: LastSetsProps) {
  return (
    <>
      {lastSets.length > 0 && (
        <div className="mt-3 rounded-2xl border border-border p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Letztes Mal
          </p>
          <div className="mt-2 divide-y divide-border">
            {lastSets.map((set, index) => (
              <div
                key={set.id}
                className="flex items-center justify-between py-2 text-sm"
              >
                <span className="text-muted">Satz {index + 1}</span>
                <span className="font-semibold tabular-nums">
                  {set.reps} × {set.weight} kg
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
