export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
};

export const exercises: Exercise[] = [
  { id: "bench-press", name: "Bankdrücken", muscleGroup: "Brust" },
  {
    id: "incline-bench-press",
    name: "Schrägbankdrücken",
    muscleGroup: "Brust",
  },
  { id: "dumbbell-fly", name: "Fliegende", muscleGroup: "Brust" },
  { id: "dips", name: "Dips", muscleGroup: "Brust" },
  { id: "cable-crossover", name: "Kabelzug Fliegende", muscleGroup: "Brust" },
  { id: "push-up", name: "Liegestütze", muscleGroup: "Brust" },
];

export type TrainingsPlan = {
  id: string;
  title: string;
  exerciseIds: string[];
  createdAt: string;
};

export type Workout = {
  id: string;
  planId: string;
  date: string;
  exercises: WorkoutExercise[];
};

export type WorkoutExercise = {
  exerciseId: string;
  sets: SetEntry[];
};

export type SetEntry = {
  id: string;
  reps: number;
  weight: number;
};
