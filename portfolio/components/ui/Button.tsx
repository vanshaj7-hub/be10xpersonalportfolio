import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  showArrow?: boolean;
  showMail?: boolean;
}

const baseStyles =
  "btn-hover inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal min-h-[44px]";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white hover:bg-navy-dark",
  secondary:
    "border-2 border-navy bg-white text-navy hover:bg-navy/5",
};

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  type = "button",
  onClick,
  disabled,
  showArrow,
  showMail,
}: ButtonProps) {
  const classes = `${baseStyles} ${variants[variant]} ${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`;

  const content = (
    <>
      {showMail && <Mail className="h-4 w-4" aria-hidden="true" />}
      {children}
      {showArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
