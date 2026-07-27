export type GradientType = "linear" | "radial";

export interface GradientConfig {
  type: GradientType;
  direction: string;
  from: string;
  to: string;
}

export const GRADIENT_DIRECTIONS = [
  { value: "to bottom", label: "Top → bottom" },
  { value: "to top", label: "Bottom → top" },
  { value: "to right", label: "Left → right" },
  { value: "to left", label: "Right → left" },
  { value: "135deg", label: "Diagonal ↘" },
  { value: "45deg", label: "Diagonal ↗" },
];

export const DEFAULT_GRADIENT: GradientConfig = {
  type: "linear",
  direction: "135deg",
  from: "#7c3aed",
  to: "#ec4899",
};

/** Hand-picked pairs so a good gradient is one click away. */
export const GRADIENT_PRESETS: GradientConfig[] = [
  { type: "linear", direction: "135deg", from: "#7c3aed", to: "#ec4899" },
  { type: "linear", direction: "135deg", from: "#0ea5e9", to: "#22d3ee" },
  { type: "linear", direction: "135deg", from: "#f59e0b", to: "#ef4444" },
  { type: "linear", direction: "to bottom", from: "#111827", to: "#4c1d95" },
  { type: "linear", direction: "135deg", from: "#a7f3d0", to: "#6ee7b7" },
  { type: "radial", direction: "circle", from: "#fde68a", to: "#f472b6" },
];

export function buildGradient({
  type,
  direction,
  from,
  to,
}: GradientConfig): string {
  return type === "radial"
    ? `radial-gradient(circle, ${from}, ${to})`
    : `linear-gradient(${direction}, ${from}, ${to})`;
}

/**
 * Read a stored CSS gradient back into editable parts so the controls reflect
 * what is actually saved. Anything unrecognised falls back to the default.
 */
export function parseGradient(value?: string): GradientConfig {
  if (!value) return DEFAULT_GRADIENT;

  const match = value.match(/^(linear|radial)-gradient\((.*)\)$/i);
  if (!match) return DEFAULT_GRADIENT;

  const type = match[1].toLowerCase() as GradientType;
  const parts = splitTopLevel(match[2]);
  if (parts.length < 2) return DEFAULT_GRADIENT;

  // A leading part that isn't a colour is the direction/shape.
  const hasDirection = !isColor(parts[0]);
  const direction = hasDirection
    ? parts[0]
    : type === "radial"
      ? "circle"
      : DEFAULT_GRADIENT.direction;
  const colors = hasDirection ? parts.slice(1) : parts;

  return {
    type,
    direction,
    from: colors[0] ?? DEFAULT_GRADIENT.from,
    to: colors[colors.length - 1] ?? DEFAULT_GRADIENT.to,
  };
}

/** Split on commas that aren't inside parentheses, e.g. inside `rgb(...)`. */
function splitTopLevel(value: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let current = "";

  for (const char of value) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
      continue;
    }
    current += char;
  }

  if (current.trim()) parts.push(current.trim());
  return parts;
}

function isColor(value: string): boolean {
  return /^(#|rgb|hsl|oklch|transparent\b)/i.test(value.trim());
}
