"use client";

import { usePlan } from "@/hooks/usePlans";
import { useParams } from "next/navigation";
import EditForm from "@/components/EditForm";

export default function EditPlan() {
  const { planId } = useParams<{ planId: string }>();
  const { plan, isLoading } = usePlan(planId);

  if (isLoading) {
    return null;
  }

  if (!plan) {
    return <p>No plan found</p>;
  }

  return <EditForm plan={plan} />;
}
