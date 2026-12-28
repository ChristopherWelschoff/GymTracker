export type Exercise = {
  id: string;
  name: string;
  muscleGroup: string;
};

export const exercises: Exercise[] = [
  // Brust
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
  {
    id: "machine-chest-press",
    name: "Bankdrücken Maschine",
    muscleGroup: "Brust",
  },
  {
    id: "incline-machine-chest-press",
    name: "Schrägbankdrücken Maschine",
    muscleGroup: "Brust",
  },
  { id: "butterfly", name: "Butterfly", muscleGroup: "Brust" },

  // Rücken
  { id: "pull-up", name: "Klimmzüge", muscleGroup: "Rücken" },
  { id: "lat-pulldown", name: "Latzug", muscleGroup: "Rücken" },
  { id: "barbell-row", name: "Langhantelrudern", muscleGroup: "Rücken" },
  { id: "seated-cable-row", name: "Rudern am Kabelzug", muscleGroup: "Rücken" },
  { id: "dumbbell-row", name: "Kurzhantelrudern", muscleGroup: "Rücken" },
  { id: "deadlift", name: "Kreuzheben", muscleGroup: "Rücken" },
  { id: "face-pull", name: "Face Pulls", muscleGroup: "Rücken" },
  { id: "wide-lat-pulldown", name: "Latzug breit", muscleGroup: "Rücken" },
  { id: "close-lat-pulldown", name: "Latzug eng", muscleGroup: "Rücken" },
  { id: "machine-rows", name: "Rudern Maschine", muscleGroup: "Rücken" },

  // Schultern
  { id: "overhead-press", name: "Schulterdrücken", muscleGroup: "Schultern" },
  {
    id: "dumbbell-shoulder-press",
    name: "Kurzhantel-Schulterdrücken",
    muscleGroup: "Schultern",
  },
  { id: "lateral-raise", name: "Seitheben", muscleGroup: "Schultern" },
  { id: "front-raise", name: "Frontheben", muscleGroup: "Schultern" },
  {
    id: "reverse-butterfly",
    name: "Reverse Butterfly",
    muscleGroup: "Schultern",
  },

  // Bizeps
  { id: "barbell-curl", name: "Langhantel-Curls", muscleGroup: "Bizeps" },
  { id: "dumbbell-curl", name: "Kurzhantel-Curls", muscleGroup: "Bizeps" },
  { id: "hammer-curl", name: "Hammer-Curls", muscleGroup: "Bizeps" },
  { id: "preacher-curl", name: "Scott-Curls", muscleGroup: "Bizeps" },

  // Trizeps
  {
    id: "triceps-pushdown",
    name: "Trizepsdrücken am Kabel",
    muscleGroup: "Trizeps",
  },
  { id: "skull-crusher", name: "Stirndrücken", muscleGroup: "Trizeps" },
  {
    id: "overhead-triceps-extension",
    name: "Trizeps-Überkopfstrecken",
    muscleGroup: "Trizeps",
  },
  {
    id: "close-grip-bench-press",
    name: "Enges Bankdrücken",
    muscleGroup: "Trizeps",
  },

  // Beine
  { id: "squat", name: "Kniebeugen", muscleGroup: "Beine" },
  { id: "leg-press", name: "Beinpresse", muscleGroup: "Beine" },
  {
    id: "romanian-deadlift",
    name: "Rumänisches Kreuzheben",
    muscleGroup: "Beine",
  },
  { id: "lunge", name: "Ausfallschritte", muscleGroup: "Beine" },
  { id: "leg-extension", name: "Beinstrecker", muscleGroup: "Beine" },
  { id: "leg-curl", name: "Beinbeuger", muscleGroup: "Beine" },
  { id: "calf-raise", name: "Wadenheben", muscleGroup: "Beine" },
  { id: "hip-thrust", name: "Hip Thrust", muscleGroup: "Beine" },
  { id: "adductor-machine", name: "Adduktor Maschine", muscleGroup: "Beine" },
  { id: "abductor-machine", name: "Abduktor Maschine", muscleGroup: "Beine" },

  // Bauch
  { id: "crunch", name: "Crunches", muscleGroup: "Bauch" },
  { id: "plank", name: "Plank", muscleGroup: "Bauch" },
  { id: "hanging-leg-raise", name: "Beinheben hängend", muscleGroup: "Bauch" },
  { id: "cable-crunch", name: "Kabel-Crunches", muscleGroup: "Bauch" },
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
