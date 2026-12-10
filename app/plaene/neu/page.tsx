import Button from "@/components/Button";
import Header from "@/components/Header";
import { Dumbbell, Plus } from "lucide-react";

export default function NewPlans() {
  return (
    <>
      <Header text="Plan erstellen" />
      <div className="flex flex-1 flex-col mt-5">
        <label htmlFor="planName" className="text-muted text-sm">
          Name des Plans
        </label>
        <input
          required
          placeholder="z.B. Push"
          id="planName"
          className="bg-surface p-4 rounded-2xl mt-2 border border-border w-full placeholder:text-muted focus:outline-none focus:border-accent"
        />
        <div className="flex  justify-between mt-5">
          <p className="text-lg font-semibold">Übungen</p>
          <p className="text-sm text-muted">0 hinzugefügt</p>
        </div>
        <div className="flex flex-1 flex-col w-full items-center justify-center border border-border rounded-2xl border-dashed">
          <Dumbbell className="text-muted size-9" />
          <p className="font-semibold mt-3">Noch keine Übungen</p>
          <p className="px-8 mt-1 text-center text-muted text-sm">
            Füge Übungen hinzu, zum Beispiel Bankdrücken oder Kniebeugen.
          </p>
        </div>
        <div className="flex flex-col my-4 gap-3 w-full">
          <Button variant="secondary" icon={Plus} text="Übung hinzufügen" />
          <Button variant="primary" text="Plan speichern" />
        </div>
      </div>
    </>
  );
}
