import { Plus, X } from "lucide-react";
import { Exercise } from "@/types/exercise";

type ExerciseRowProps = {
  exercises: Exercise[];
  onExerciseAction: (id: string) => void;
  variant: "add" | "remove";
};

export default function ExerciseRow({
  exercises,
  onExerciseAction,
  variant,
}: ExerciseRowProps) {
  const isAdd = variant === "add";
  const Icon = isAdd ? Plus : X;

  return (
    <>
      {exercises.map((exercise) => (
        <li
          key={exercise.id}
          className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-surface py-1.5 pr-1.5 pl-4"
        >
          <div className="min-w-0">
            <p className="truncate font-semibold">{exercise.name}</p>
            <p className="text-sm text-muted">{exercise.muscleGroup}</p>
          </div>
          <button
            onClick={() => onExerciseAction(exercise.id)}
            type="button"
            aria-label={`${exercise.name} ${isAdd ? "hinzufügen" : "entfernen"}`}
            className={`flex size-11 shrink-0 items-center justify-center rounded-xl active:scale-95 ${
              isAdd ? "text-accent" : "text-muted"
            }`}
          >
            <Icon className="size-5" />
          </button>
        </li>
      ))}
    </>
  );
}
