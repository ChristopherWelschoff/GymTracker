import { LucideIcon } from "lucide-react";
import Link from "next/link";

type ButtonProps = {
  text: string;
  icon?: LucideIcon;
  href?: string;
  variant?: "primary" | "secondary";
};

const styleBase =
  "flex w-full justify-center items-center rounded-2xl gap-2 text-xl p-5 font-bold tracking-wide ";

const variantStyles = {
  primary: "bg-accent text-accent-foreground",
  secondary: "bg-surface text-accent border border-border",
};
export default function Button({
  text,
  icon: Icon,
  href,
  variant = "primary",
}: ButtonProps) {
  if (href) {
    return (
      <Link href={href} className={`${styleBase} ${variantStyles[variant]}`}>
        {Icon && <Icon />}
        {text}
      </Link>
    );
  }
  return (
    <button type="button" className={`${styleBase} ${variantStyles[variant]}`}>
      {Icon && <Icon />}
      {text}
    </button>
  );
}
