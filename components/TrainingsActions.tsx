import Button from "./Button";

type TrainingsActionsProps = {
  onFinishSet: () => void;
  index: number;
  onPrevExercise: () => void;
  onNextExercise: () => void;
  exerciseCount: number;
  onFinishWorkout: () => void;
};

export default function TrainingsActions({
  onFinishSet,
  index,
  onPrevExercise,
  onNextExercise,
  exerciseCount,
  onFinishWorkout,
}: TrainingsActionsProps) {
  return (
    <div className="my-4 flex flex-col gap-3">
      <Button onClick={onFinishSet} size="sm" text="Satz abschließen" />
      <div className="flex gap-3">
        {index > 0 && (
          <Button
            text="Vorherige Übung"
            variant="secondary"
            size="sm"
            onClick={onPrevExercise}
          />
        )}
        {index < exerciseCount - 1 && (
          <Button
            text="Nächste Übung"
            variant="secondary"
            size="sm"
            onClick={onNextExercise}
          />
        )}
      </div>
      {index === exerciseCount - 1 && (
        <div className="my-5">
          <Button
            variant="outline"
            size="sm"
            text="Training beenden"
            onClick={onFinishWorkout}
          />
        </div>
      )}
    </div>
  );
}
