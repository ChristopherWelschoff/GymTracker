"use client";
import Header from "@/components/Header";
import { useParams } from "next/navigation";

export default function EditPlan() {
  const { planId } = useParams();

  return <Header date={new Date()} text="Plan editieren" />;
}
