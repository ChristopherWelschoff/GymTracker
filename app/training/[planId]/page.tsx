"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { SetEntry, exercises, Workout } from "@/types/exercise";
import { useCounter } from "@/hooks/useCounter";
import SetRow from "@/components/SetRow";
import { usePlan } from "@/hooks/usePlans";
import { useWorkouts } from "@/hooks/useWorkouts";
import LastSets from "@/components/LastSets";
import SetEntryCard from "@/components/SetEntryCard";
import TrainingsActions from "@/components/TrainingsActions";
import Header from "@/components/Header";
import { saveWorkout } from "@/lib/storage";

export default function StartTraining() {
  const { planId } = useParams<{ planId: string }>();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState<number>(0);
  const weight = useCounter({ initial: 10, step: 2.5, min: 0 });
  const reps = useCounter({ initial: 1, step: 1, min: 1 });
  const [finishedSets, setFinishedSets] = useState<{
    [key: string]: SetEntry[];
  }>({});
  const { plan, isLoading } = usePlan(planId);
  const { workouts } = useWorkouts();
  const router = useRouter();

  if (isLoading) {
    return null;
  }

  if (!plan) {
    return <p>No plan found</p>;
  }

  const currentExerciseId = plan.exerciseIds[currentExerciseIndex];

  const lastWorkout = workouts.findLast(
    (workout) =>
      workout.planId === planId &&
      workout.exercises.some((entry) => entry.exerciseId === currentExerciseId),
  );
  const lastSets =
    lastWorkout?.exercises.find(
      (entry) => entry.exerciseId === currentExerciseId,
    )?.sets ?? [];

  const currentExercise = exercises.find(({ id }) => id === currentExerciseId);
  const currentSets = finishedSets[currentExerciseId] ?? [];

  function handleFinishSet() {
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

  function handleDeleteSet(setId: string) {
    setFinishedSets((prev) => {
      const oldSets = prev[currentExerciseId] ?? [];
      const remainingSets = oldSets.filter((set) => set.id !== setId);

      return { ...prev, [currentExerciseId]: remainingSets };
    });
  }

  function handleNextExercise() {
    setCurrentExerciseIndex((prev) => prev + 1);
    weight.reset();
    reps.reset();
  }

  function handlePrevExercise() {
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

  function handleFinishWorkout() {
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
        <Header date={new Date()} text={currentExercise?.name} />
        <p className="text-sm text-muted">
          Übung {currentExerciseIndex + 1} von {plan.exerciseIds.length}
        </p>
      </div>

      <div className="mt-6 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
        <LastSets lastSets={lastSets} />
        <SetRow sets={currentSets} onDelete={handleDeleteSet} />

        <SetEntryCard currentSets={currentSets} weight={weight} reps={reps} />
      </div>

      <TrainingsActions
        onFinishSet={handleFinishSet}
        index={currentExerciseIndex}
        onPrevExercise={handlePrevExercise}
        onNextExercise={handleNextExercise}
        exerciseCount={plan.exerciseIds.length}
        onFinishWorkout={handleFinishWorkout}
      />
    </div>
  );
}
