import { CircleAlert } from "lucide-react";

/**
 * Inline form error.
 *
 * Auth failures used to surface as a toast in the corner, far from the field
 * that caused them and gone before it could be read. Keeping the message in
 * the form means it stays put and fades in where the user is already looking.
 */
export function FormError({ message }: { message?: string | null }) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="text-destructive animate-fade-in flex items-start gap-1.5 text-sm"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </p>
  );
}
