/**
 * A case study's tech stack (the backend's `chips`) as a row of small chips. Renders nothing
 * when the list is empty. Each template styles its own class (`svc-tech` on service pages,
 * `case-tech` on the homepage and inner pages).
 */
export function TechChips({ tech, className = "svc-tech" }: { tech?: string[]; className?: string }) {
  if (!tech?.length) return null;
  return (
    <ul className={className} aria-label="Tech stack">
      {tech.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}
