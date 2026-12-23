"use client";
import { getPlans } from "@/lib/storage";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TrainingsPlan } from "@/types/exercise";
import { exercises } from "@/types/exercise";
import Button from "@/components/Button";
import Counter from "@/components/SetCounter";
import { useCounter } from "@/hooks/useCounter";
import { Check } from "lucide-react";

export default function StartTraining() {
  const { planId } = useParams<{ planId: string }>();
  const [plan, setPlan] = useState<TrainingsPlan | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const weight = useCounter({ initial: 10, step: 2.5, min: 0 });
  const reps = useCounter({ initial: 1, step: 1, min: 1 });
  const [finishedSets, setFinishedSets] = useState<
    {
      weight: number;
      reps: number;
      id: string;
    }[]
  >([]);

  function finishSet() {
    const newSet = {
      weight: weight.value,
      reps: reps.value,
      id: crypto.randomUUID(),
    };

    setFinishedSets((prev) => [...prev, newSet]);
  }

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

  function nextExercise() {
    setCurrentIndex((prev) => prev + 1);
  }
  function lastExercise() {
    setCurrentIndex((prev) => prev - 1);
  }
  return (
    <>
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

        <div className="flex flex-col gap-3">
          {finishedSets.map((set, index) => (
            <div
              key={set.id}
              className="flex items-center justify-between rounded-2xl bg-surface p-4"
            >
              <p className="text-muted">Satz {index + 1}</p>
              <p className="text-lg font-semibold">
                {set.weight} kg × {set.reps}
              </p>
              <Check className="text-accent" />
            </div>
          ))}
        </div>

        <div className="my-4 flex flex-col gap-5 rounded-2xl border-2 border-accent bg-surface p-4">
          <p className="font-semibold text-accent">
            Satz {finishedSets.length + 1}
          </p>

          <Counter
            text="Gewicht in kg"
            counter={weight.value}
            increaseCounter={weight.increase}
            descreaseCounter={weight.decrease}
          />
          <Counter
            increaseCounter={reps.increase}
            descreaseCounter={reps.decrease}
            text="Wiederh."
            counter={reps.value}
          />
        </div>

        <div className="my-4 flex flex-col gap-3">
          <Button onClick={finishSet} size="sm" text="Satz abschließen" />
          <div className="flex gap-3">
            {currentIndex > 0 && (
              <Button
                text="Vorherige Übung"
                variant="secondary"
                size="sm"
                onClick={lastExercise}
              />
            )}
            {currentIndex < plan.exerciseIds.length - 1 && (
              <Button
                text="Nächste Übung"
                variant="secondary"
                size="sm"
                onClick={nextExercise}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
