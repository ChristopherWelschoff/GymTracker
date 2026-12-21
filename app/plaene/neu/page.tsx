"use client";
import Button from "@/components/Button";
import Header from "@/components/Header";
import { Dumbbell, Plus, Check } from "lucide-react";
import { useState } from "react";
import { exercises, TrainingsPlan } from "@/types/exercise";
import { savePlan } from "@/lib/storage";
import { useRouter } from "next/navigation";

export default function NewPlans() {
  const router = useRouter();
  const [newPlanTitle, setNewPlanTitle] = useState("");
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [newExercises, setNewExercises] = useState<string[]>([]);

  console.log(`Üungen: ${newExercises}`);

  function toggleNewExercises(id: string) {
    if (newExercises.includes(id)) {
      const filteredExercises = newExercises.filter(
        (exercise) => exercise !== id,
      );
      setNewExercises(filteredExercises);
      return;
    }

    setNewExercises([...newExercises, id]);
  }

  function handleSavePlan() {
    if (!newPlanTitle.trim() || newExercises.length === 0) {
      return;
    }
    const newPlan: TrainingsPlan = {
      id: crypto.randomUUID(),
      title: newPlanTitle.trim(),
      exerciseIds: newExercises,
      createdAt: new Date().toISOString(),
    };

    savePlan(newPlan);
    router.push("/");
  }

  return (
    <>
      <Header date={new Date()} text="Plan erstellen" />
      <div className="flex flex-1 flex-col mt-5 min-h-0">
        <label htmlFor="planName" className="text-muted text-sm">
          Name des Plans
        </label>
        <input
          onChange={(event) => setNewPlanTitle(event.target.value)}
          value={newPlanTitle}
          required
          placeholder="z. B. Push"
          id="planName"
          className="bg-surface p-4 rounded-2xl mt-2 border border-border w-full placeholder:text-muted focus:outline-none focus:border-accent"
        />

        <div className="flex justify-between mt-5">
          <p className="text-lg font-semibold">Übungen</p>
          <p className="text-sm text-muted">
            {`${newExercises.length} hinzugefügt`}{" "}
          </p>
        </div>

        {!isPickerOpen ? (
          <div className="flex flex-1 flex-col w-full items-center justify-center border border-border rounded-2xl border-dashed">
            <Dumbbell className="text-muted size-9" />
            <p className="font-semibold mt-3">Noch keine Übungen</p>
            <p className="px-8 mt-1 text-center text-muted text-sm">
              Füge Übungen hinzu, zum Beispiel Bankdrücken oder Kniebeugen.
            </p>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto border border-border rounded-2xl divide-y divide-border">
            {exercises.map((exercise) => {
              const isPicked = newExercises.includes(exercise.id);
              return (
                <li
                  key={exercise.id}
                  className="flex justify-between items-center px-4 py-3"
                >
                  <div>
                    <p className="text-lg font-semibold">{exercise.name}</p>
                    <p className="text-sm text-muted">{exercise.muscleGroup}</p>
                  </div>
                  <button
                    onClick={() => toggleNewExercises(exercise.id)}
                    type="button"
                    aria-label={`${exercise.name} hinzufügen`}
                    className="flex items-center justify-center size-8 rounded-full bg-accent text-accent-foreground active:scale-95"
                  >
                    {isPicked ? (
                      <Check className="size-5" />
                    ) : (
                      <Plus className="size-5" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex flex-col my-4 gap-3 w-full">
          {!isPickerOpen ? (
            <Button
              size="md"
              onClick={() => setIsPickerOpen(!isPickerOpen)}
              variant="secondary"
              icon={Plus}
              text="Übung hinzufügen"
            />
          ) : (
            <Button
              size="md"
              onClick={() => setIsPickerOpen(!isPickerOpen)}
              variant="secondary"
              text="Ausblenden"
            />
          )}

          <Button
            size="md"
            onClick={handleSavePlan}
            variant="primary"
            text="Plan speichern"
          />
        </div>
      </div>
    </>
  );
}
