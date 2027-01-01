import { Exercise, TrainingsPlan } from "@/types/exercise";
import Link from "next/link";
import { Pencil } from "lucide-react";
import Button from "./Button";

type PlanCardProps = {
  plan: TrainingsPlan;
  exercises: Exercise[];
};

export default function PlanCard({ plan, exercises }: PlanCardProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <h2 className="truncate font-bold">{plan.title}</h2>
          <Link
            href={`/plaene/${plan.id}/edit`}
            aria-label={`${plan.title} bearbeiten`}
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted active:scale-95"
          >
            <Pencil className="text-muted size-4" />
          </Link>
        </div>
        <span className="shrink-0 text-sm text-muted">
          {plan.exerciseIds.length} Übungen
        </span>
      </div>
      <p className="text-left text-muted truncate">
        {exercises.map((exercise) => exercise.name).join(" · ")}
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
}
