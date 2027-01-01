import { X, Trash2 } from "lucide-react";
import Button from "@/components/Button";
import Header from "./Header";
import { TrainingsPlan } from "@/types/exercise";
import { exercises } from "@/data/exercises";
import { useState } from "react";
import { deletePlan, updatePlan } from "@/lib/storage";
import { useRouter } from "next/navigation";
import ExerciseRow from "./ExerciseRow";

type EditFormProps = {
  plan: TrainingsPlan;
};
export default function EditForm({ plan }: EditFormProps) {
  const [title, setTitle] = useState(plan.title);
  const [exerciseIds, setExerciseIds] = useState(plan.exerciseIds);
  const router = useRouter();
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  function handleRemoveExercise(exerciseId: string) {
    const newExerciseList = exerciseIds.filter((id) => id !== exerciseId);
    setExerciseIds(newExerciseList);
  }
  function handleAddExercise(exerciseId: string) {
    setExerciseIds([...exerciseIds, exerciseId]);
  }

  function handleSave() {
    const newPlan = { ...plan, title, exerciseIds };
    updatePlan(newPlan);
    router.push("/");
  }

  function togglePicker() {
    setIsPickerOpen(!isPickerOpen);
  }

  function handleDeletePlan(planId: string) {
    deletePlan(planId);
    router.push("/");
  }

  const currentExercises = exerciseIds
    .map((id) => exercises.find((exercise) => exercise.id === id))
    .filter((exercise) => exercise !== undefined);

  const availableExercises = exercises.filter(
    (exercise) => !exerciseIds.includes(exercise.id),
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Header date={new Date()} text="Plan editieren" />

      <div className="mt-6 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="plan-title"
            className="text-xs font-semibold uppercase tracking-wide text-muted"
          >
            Planname
          </label>
          <input
            onChange={(event) => setTitle(event?.target.value)}
            value={title}
            id="plan-title"
            type="text"
            className="h-13 rounded-2xl border border-border bg-surface px-4 text-base focus:outline-2 focus:outline-offset-2 focus:outline-accent"
          />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
              Übungen
            </h2>
            <span className="text-sm text-muted">{exerciseIds.length}</span>
          </div>

          <ul className="flex flex-col gap-2">
            <ExerciseRow
              exercises={currentExercises}
              onExerciseAction={handleRemoveExercise}
              variant="remove"
            />
          </ul>
          {isPickerOpen && (
            <div className="flex flex-col gap-3 rounded-2xl border border-border p-3">
              <div className="flex items-center justify-between pl-1">
                <h3 className="text-sm font-semibold">Übung hinzufügen</h3>
                <button
                  onClick={togglePicker}
                  type="button"
                  aria-label="Auswahl schließen"
                  className="flex size-11 items-center justify-center rounded-xl text-muted active:scale-95"
                >
                  <X className="size-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-2">
                <ExerciseRow
                  exercises={availableExercises}
                  onExerciseAction={handleAddExercise}
                  variant="add"
                />
              </ul>
            </div>
          )}
          {!isPickerOpen && (
            <Button
              onClick={togglePicker}
              size="sm"
              variant="outline"
              text="Übung hinzufügen"
            />
          )}
        </div>
      </div>

      <div className="my-4 flex flex-col gap-3">
        <Button onClick={handleSave} size="sm" text="Speichern" />
        <button
          onClick={() => handleDeletePlan(plan.id)}
          type="button"
          className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-red-400/40 font-semibold text-red-400 active:scale-95"
        >
          <Trash2 className="size-4" />
          Plan löschen
        </button>
      </div>
    </div>
  );
}
