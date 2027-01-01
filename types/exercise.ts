export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
};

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
