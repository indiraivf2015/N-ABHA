import { clinic } from "@/config/clinic";

export function EeatBlock({
  lastReviewedBy,
  dateModified,
  author,
}: {
  lastReviewedBy: string;
  dateModified: string;
  author?: string;
}) {
  return (
    <footer className="mt-12 pt-6 border-t border-border text-sm font-body text-muted-foreground space-y-1">
      {author && <p>Author: {author}</p>}
      <p>Medically reviewed by: {lastReviewedBy}</p>
      <p>Last reviewed: {new Date(dateModified).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
      <p className="text-xs">{clinic.affiliation}</p>
    </footer>
  );
}
