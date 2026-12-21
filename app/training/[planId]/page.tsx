"use client";
import { getPlans } from "@/lib/storage";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TrainingsPlan } from "@/types/exercise";
import { exercises } from "@/types/exercise";
import Button from "@/components/Button";
import { Minus, Plus } from "lucide-react";
import {} from "next/dist/server/web/spec-extension/adapters/request-cookies";
import SetCounter from "@/components/SetCounter";
import Counter from "@/components/SetCounter";

export default function StartTraining() {
  const { planId } = useParams<{ planId: string }>();
  const [plan, setPlan] = useState<TrainingsPlan | undefined>();
  const [reps, setReps] = useState<number>(1);
  const [weight, setWeight] = useState<number>(10);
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
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-start justify-between pt-6">
        <div>
          <p className="text-sm text-muted">{plan.title}</p>
          <h1 className="text-3xl font-bold">{currentExercise?.name}</h1>
        </div>
        <p className="text-sm text-muted">
          Übung {currentIndex + 1} von {plan.exerciseIds.length}
        </p>
      </div>
      <div className="flex flex-col gap-5 rounded-2xl border-2 border-accent bg-surface p-4">
        <p className="font-semibold text-accent">Satz 1</p>
        <Counter text="Gewicht in kg" counter={reps} />
        <Counter text="Wiederh." counter={weight} />
      </div>

      <div className="my-4 flex flex-col gap-3">
        <Button size="sm" text="Satz abschließen" />
        {currentIndex < plan.exerciseIds.length - 1 && (
          <Button
            text="nächste übung"
            variant="secondary"
            size="sm"
            onClick={nextExercise}
          />
        )}
      </div>
    </div>
  );
}
