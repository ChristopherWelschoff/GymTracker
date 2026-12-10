import { LucideIcon } from "lucide-react";

type ButtonProps = {
  text: string;
  icon?: LucideIcon;
};
export default function Button({ text, icon: Icon }: ButtonProps) {
  return (
    <div className="w-full mt-6">
      <button className="flex w-full justify-center items-center rounded-2xl gap-2 bg-accent text-xl p-5 text-accent-foreground font-bold tracking-wide ">
        {Icon && <Icon />}
        {text}
      </button>
    </div>
  );
}
