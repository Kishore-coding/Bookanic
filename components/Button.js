import Link from "next/link";

// Reusable button — can render as link or button element
export default function Button({
  children,
  href,
  variant = "primary",
  type = "button",
  className = "",
  onClick,
}) {
  const baseClass =
    variant === "primary"
      ? "btn-primary"
      : variant === "secondary"
        ? "btn-secondary"
        : "";

  // If href is provided, render as Next.js Link
  if (href) {
    return (
      <Link href={href} className={`${baseClass} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClass} ${className}`}
    >
      {children}
    </button>
  );
}
