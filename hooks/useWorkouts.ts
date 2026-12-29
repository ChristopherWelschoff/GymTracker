"use client";
import { useEffect, useState } from "react";
import { Workout } from "@/types/exercise";
import { getWorkouts } from "@/lib/storage";

export function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  useEffect(() => {
    const savedWorkouts = getWorkouts();
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setWorkouts(savedWorkouts);
  }, []);

  return { workouts };
}
