import { useEffect } from "react";
import { useState } from "react";
import { getPlans } from "@/lib/storage";
import { TrainingsPlan } from "@/types/exercise";

export function usePlan(planId: string) {
  const [isLoading, setIsLoading] = useState(true);
  const [plan, setPlan] = useState<TrainingsPlan | undefined>();

  useEffect(() => {
    const savedPlans = getPlans();

    const foundPlan = savedPlans.find(({ id }) => id === planId);
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setPlan(foundPlan);

    setIsLoading(false);
  }, [planId]);

  return { isLoading, plan };
}
