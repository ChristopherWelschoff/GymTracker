import { TrainingsPlan, Workout } from "@/types/exercise";
const STORAGE_KEY = "plans";
const WORKOUT_KEY = "workouts";

export function getPlans(): TrainingsPlan[] {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return [];
  }

  return JSON.parse(stored);
}

export function savePlan(newPlan: TrainingsPlan) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...getPlans(), newPlan]));
}

export function getWorkouts(): Workout[] {
  const stored = localStorage.getItem(WORKOUT_KEY);

  if (!stored) {
    return [];
  }
  return JSON.parse(stored);
}

export function saveWorkout(newWorkout: Workout) {
  localStorage.setItem(
    WORKOUT_KEY,
    JSON.stringify([...getWorkouts(), newWorkout]),
  );
}

export function updatePlan(newPlan: TrainingsPlan) {
  const plans = getPlans();
  const updatetPlan = plans.map((plan) =>
    plan.id === newPlan.id ? newPlan : plan,
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatetPlan));
}

export function deletePlan(planId: string) {
  const plans = getPlans();
  const newPlans = plans.filter((plan) => plan.id !== planId);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPlans));
}
