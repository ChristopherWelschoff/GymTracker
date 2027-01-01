import { SetEntry, TrainingsPlan, Workout } from "@/types/exercise";
const STORAGE_KEY = "plans";
const WORKOUT_KEY = "workouts";

function draftKey(planId: string) {
  const DRAFT_KEY = `draft-${planId}`;
  return DRAFT_KEY;
}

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
  const updatedPlan = plans.map((plan) =>
    plan.id === newPlan.id ? newPlan : plan,
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlan));
}

export function deletePlan(planId: string) {
  const plans = getPlans();
  const newPlans = plans.filter((plan) => plan.id !== planId);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPlans));
}

export function getDraft(planId: string): Record<string, SetEntry[]> {
  const draftPlan = localStorage.getItem(draftKey(planId));

  if (!draftPlan) {
    return {};
  }

  return JSON.parse(draftPlan);
}

export function saveDraft(planId: string, sets: Record<string, SetEntry[]>) {
  localStorage.setItem(draftKey(planId), JSON.stringify(sets));
}

export function clearDraft(planId: string) {
  localStorage.removeItem(draftKey(planId));
}
