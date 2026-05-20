// Wraps page sections with consistent max-width and padding
export default function SectionContainer({
  children,
  className = "",
  id,
  background = "white",
}) {
  const bgClass =
    background === "gray"
      ? "bg-slate-50"
      : background === "primary"
        ? "bg-primary text-white"
        : "bg-white";

  return (
    <section id={id} className={`section-padding ${bgClass} ${className}`}>
      <div className="section-container">{children}</div>
    </section>
  );
}
