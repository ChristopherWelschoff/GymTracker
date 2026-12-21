"use client";
import { getPlans } from "@/lib/storage";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TrainingsPlan } from "@/types/exercise";
import { exercises } from "@/types/exercise";
import Button from "@/components/Button";

export default function StartTraining() {
  const { planId } = useParams<{ planId: string }>();
  const [plan, setPlan] = useState<TrainingsPlan | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  useEffect(() => {
    const plans = getPlans();

    const foundPlan = plans.find(({ id }) => id === planId);
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setPlan(foundPlan);
    setIsLoading(false);
  }, [planId]);

  if (isLoading) {
    return null;
  }

  if (!plan) {
    return <p>No plan found</p>;
  }

  const currentExercise = exercises.find(
    ({ id }) => id === plan.exerciseIds[currentIndex],
  );
  console.log(currentExercise);

  function nextExercise() {
    setCurrentIndex((prev) => prev + 1);
  }
  return (
    <>
      <div className="flex items-start justify-between pt-6">
        <div>
          <p className="text-sm text-muted">{plan.title}</p>
          <h1 className="text-3xl font-bold">{currentExercise?.name}</h1>
        </div>
        <p className="text-sm text-muted">
          Übung {currentIndex + 1} von {plan.exerciseIds.length}
        </p>
      </div>
      {currentIndex < plan.exerciseIds.length - 1 && (
        <Button onClick={nextExercise} size="md" text="nächste übung" />
      )}
    </>
  );
}
