import Button from "@/components/Button";
import Header from "@/components/Header";
import { Dumbbell, Plus } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header date={new Date()} text="Willkommen" />
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center justify-center size-36 rounded-full bg-surface">
          <Dumbbell className="text-accent size-12" />
        </div>
        <p className="text-2xl font-medium mt-5">Noch keine Pläne</p>
        <p className="text-center text-muted text-lg mt-2">
          Erstelle deinen ersten Trainingsplan, zum Beispiel Push.Pull oder
          Beine. Danach kannst du direkt loslegen.
        </p>
        <div className="w-full mt-6">
          <Button href="/plaene/neu" icon={Plus} text="Plan erstellen" />
        </div>
      </div>
    </>
  );
}
