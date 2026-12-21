import { TrainingsPlan } from "@/types/exercise";
const STORAGE_KEY = "plans";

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
