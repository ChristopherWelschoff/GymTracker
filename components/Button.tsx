import { LucideIcon } from "lucide-react";
import Link from "next/link";

type ButtonProps = {
  text: string;
  icon?: LucideIcon;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  onClick?: () => void;
  size: "sm" | "md";
};

const styleBase =
  "flex w-full justify-center items-center rounded-2xl gap-2 font-bold tracking-wide ";

const variantStyles = {
  primary: "bg-accent text-accent-foreground",
  secondary: "bg-surface text-accent border border-border",
  outline: "border-2 border-accent bg-transparent text-accent",
};

const sizeStyles = { md: "p-5 text-xl", sm: "p-3 text-base" };
export default function Button({
  text,
  icon: Icon,
  href,
  variant = "primary",
  onClick,
  size = "md",
}: ButtonProps) {
  if (href) {
    return (
      <Link
        href={href}
        className={`${styleBase} ${sizeStyles[size]} ${variantStyles[variant]}`}
      >
        {Icon && <Icon />}
        {text}
      </Link>
    );
  }
  return (
    <button
      onClick={onClick}
      type="button"
      className={`${styleBase} ${sizeStyles[size]} ${variantStyles[variant]}`}
    >
      {Icon && <Icon />}
      {text}
    </button>
  );
}
