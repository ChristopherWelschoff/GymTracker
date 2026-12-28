"use client";
import { getPlans, saveWorkout, getWorkouts } from "@/lib/storage";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SetEntry, TrainingsPlan, Workout } from "@/types/exercise";
import { exercises } from "@/types/exercise";
import Button from "@/components/Button";
import { useCounter } from "@/hooks/useCounter";
import Counter from "@/components/SetCounter";
import SetRow from "@/components/SetRow";

export default function StartTraining() {
  const { planId } = useParams<{ planId: string }>();
  const [plan, setPlan] = useState<TrainingsPlan | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState<number>(0);
  const weight = useCounter({ initial: 10, step: 2.5, min: 0 });
  const reps = useCounter({ initial: 1, step: 1, min: 1 });
  const router = useRouter();
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  const [finishedSets, setFinishedSets] = useState<Record<string, SetEntry[]>>(
    {},
  );

  useEffect(() => {
    const savedPlans = getPlans();
    const savedWorkouts = getWorkouts();

    const foundPlan = savedPlans.find(({ id }) => id === planId);
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setPlan(foundPlan);
    setWorkouts(savedWorkouts);
    setIsLoading(false);
  }, [planId]);

  if (isLoading) {
    return null;
  }

  if (!plan) {
    return <p>No plan found</p>;
  }

  const currentExerciseId = plan.exerciseIds[currentExerciseIndex];

  const lastWorkout = workouts.findLast((workout) => workout.planId === planId);
  const lastSets =
    lastWorkout?.exercises.find(
      (entry) => entry.exerciseId === currentExerciseId,
    )?.sets ?? [];

  const currentExercise = exercises.find(({ id }) => id === currentExerciseId);
  const currentSets = finishedSets[currentExerciseId] ?? [];

  function finishSet() {
    const newSet = {
      id: crypto.randomUUID(),
      weight: weight.value,
      reps: reps.value,
    };

    setFinishedSets((prev) => {
      const oldSets = prev[currentExerciseId] ?? [];
      const updatedSets = [...oldSets, newSet];

      return { ...prev, [currentExerciseId]: updatedSets };
    });
  }

  function deleteSet(setId: string) {
    setFinishedSets((prev) => {
      const oldSets = prev[currentExerciseId] ?? [];
      const remainingSets = oldSets.filter((set) => set.id !== setId);

      return { ...prev, [currentExerciseId]: remainingSets };
    });
  }

  function nextExercise() {
    setCurrentExerciseIndex((prev) => prev + 1);
    weight.reset();
    reps.reset();
  }

  function previousExercise() {
    setCurrentExerciseIndex((prev) => prev - 1);
    weight.reset();
    reps.reset();
  }

  const workoutExercises = plan.exerciseIds
    .map((exerciseId) => ({
      exerciseId: exerciseId,
      sets: finishedSets[exerciseId] ?? [],
    }))
    .filter((exercise) => exercise.sets.length > 0);

  function finishWorkout() {
    if (workoutExercises.length === 0) {
      return;
    }
    const workout: Workout = {
      id: crypto.randomUUID(),
      planId: planId,
      date: new Date().toISOString(),
      exercises: workoutExercises,
    };
    saveWorkout(workout);
    router.push("/");
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-start justify-between pt-6">
        <div>
          <p className="text-sm text-muted">{plan.title}</p>
          <h1 className="text-3xl font-bold">{currentExercise?.name}</h1>
        </div>
        <p className="text-sm text-muted">
          Übung {currentExerciseIndex + 1} von {plan.exerciseIds.length}
        </p>
      </div>

      <div className="mt-6 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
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
        <SetRow sets={currentSets} onDelete={deleteSet} />

        <div className="flex flex-col gap-5 rounded-2xl border-2 border-accent bg-surface p-4">
          <p className="font-semibold text-accent">
            Satz {currentSets.length + 1}
          </p>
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
      </div>

      <div className="my-4 flex flex-col gap-3">
        <Button onClick={finishSet} size="sm" text="Satz abschließen" />
        <div className="flex gap-3">
          {currentExerciseIndex > 0 && (
            <Button
              text="Vorherige Übung"
              variant="secondary"
              size="sm"
              onClick={previousExercise}
            />
          )}
          {currentExerciseIndex < plan.exerciseIds.length - 1 && (
            <Button
              text="Nächste Übung"
              variant="secondary"
              size="sm"
              onClick={nextExercise}
            />
          )}
        </div>
        {currentExerciseIndex === plan.exerciseIds.length - 1 && (
          <div className="my-5">
            <Button
              variant="outline"
              size="sm"
              text="Training beenden"
              onClick={finishWorkout}
            />
          </div>
        )}
      </div>
    </div>
  );
}
