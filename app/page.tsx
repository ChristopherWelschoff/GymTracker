"use client";
import Button from "@/components/Button";
import Header from "@/components/Header";
import { getPlans } from "@/lib/storage";
import { TrainingsPlan } from "@/types/exercise";
import { Dumbbell, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { exercises } from "@/types/exercise";

export default function Home() {
  const [trainingsPlans, setTrainingPlans] = useState<TrainingsPlan[]>([]);
  useEffect(() => {
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setTrainingPlans(getPlans());
  }, []);

  if (trainingsPlans.length >= 1) {
    return (
      <>
        <Header date={new Date()} text="Willkommen" />
        <p className="my-4 text-muted text-sm">Deine Pläne</p>
        <div className="flex bg-surface flex-col border border-border rounded-2xl">
          <div className="p-4">
            {trainingsPlans.map((plan) => {
              const planExercises = exercises.filter((exercise) =>
                plan.exerciseIds.includes(exercise.id),
              );
              return (
                <div key={plan.id}>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-lg">{plan.title}</p>
                    <p className="text-muted text-sm">
                      {plan.exerciseIds.length} Übungen
                    </p>
                  </div>
                  <p className="text-left text-muted truncate">
                    {planExercises.map((exercise) => exercise.name).join(" · ")}
                  </p>
                  <div className="my-3">
                    <Button
                      href={`/training/${plan.id}`}
                      size="sm"
                      text="Training starten"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="w-full mt-6">
          <Button
            size="md"
            variant="secondary"
            href="/plaene/neu"
            icon={Plus}
            text="Neuer Plan"
          />
        </div>
      </>
    );
  }
  return (
    <>
      <Header date={new Date()} text="Willkommen" />
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center justify-center size-36 rounded-full bg-surface">
          <Dumbbell className="text-accent size-12" />
        </div>
        <p className="text-2xl font-medium mt-5">Noch keine Pläne</p>
        <p className="text-center text-muted text-lg mt-2">
          Erstelle deinen ersten Trainingsplan, zum Beispiel Push.Pull oder
          Beine. Danach kannst du direkt loslegen.
        </p>
        <div className="w-full mt-6">
          <Button
            size="md"
            href="/plaene/neu"
            icon={Plus}
            text="Plan erstellen"
          />
        </div>
      </div>
    </>
  );
}
