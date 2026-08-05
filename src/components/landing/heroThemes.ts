import type { Profile } from "@/api/admin/getProfileBySlug";

/**
 * The looks the hero preview can be switched into.
 *
 * These are plain `Profile` values, not a bespoke marketing format — the hero
 * feeds them straight into `ProfileRenderer`, the same component that draws a
 * real published page. A theme that can't be expressed here can't be built in
 * the editor either, so the landing page can never promise something the
 * product doesn't do.
 */
export interface HeroTheme {
  id: string;
  /** Shown under the chips and read out to screen readers. */
  name: string;
  /** What the chip itself is painted with. */
  swatch: string;
  style: Profile["style"];
  /** Fill and text colour per link row, in display order. */
  rows: { background: string; text: string }[];
}

const blank = {
  backgroundColor: "",
  backgroundGradient: "",
  backgroundImage: "",
  titleBackgroundColor: "",
  bioBackgroundColor: "",
  font: "",
};

export const HERO_THEMES: HeroTheme[] = [
  {
    id: "aurora",
    name: "Aurora",
    swatch: "linear-gradient(135deg, #2e1065, #7c3aed 55%, #ec4899)",
    style: {
      ...blank,
      backgroundGradient:
        "linear-gradient(160deg, #2e1065, #7c3aed 55%, #ec4899)",
      titleColor: "#ffffff",
      bioColor: "#ede9fe",
      slugColor: "#ffffff",
      slugBackgroundColor: "rgba(255,255,255,0.18)",
    },
    rows: [
      { background: "#ffffff", text: "#2e1065" },
      { background: "rgba(0,0,0,0.24)", text: "#ffffff" },
      { background: "rgba(0,0,0,0.24)", text: "#ffffff" },
      { background: "#f9a8d4", text: "#500724" },
    ],
  },
  {
    id: "ember",
    name: "Ember",
    swatch: "linear-gradient(135deg, #431407, #ea580c 55%, #fbbf24)",
    style: {
      ...blank,
      backgroundGradient:
        "linear-gradient(160deg, #431407, #ea580c 55%, #fbbf24)",
      titleColor: "#ffffff",
      bioColor: "#ffedd5",
      slugColor: "#ffffff",
      slugBackgroundColor: "rgba(0,0,0,0.24)",
    },
    rows: [
      { background: "#fff7ed", text: "#431407" },
      { background: "rgba(0,0,0,0.3)", text: "#ffffff" },
      { background: "rgba(0,0,0,0.3)", text: "#ffffff" },
      { background: "#fde68a", text: "#451a03" },
    ],
  },
  {
    id: "mint",
    name: "Mint",
    swatch: "linear-gradient(135deg, #042f2e, #0d9488 58%, #5eead4)",
    style: {
      ...blank,
      backgroundGradient:
        "linear-gradient(165deg, #042f2e, #0d9488 58%, #5eead4)",
      titleColor: "#ffffff",
      bioColor: "#ccfbf1",
      slugColor: "#ffffff",
      slugBackgroundColor: "rgba(0,0,0,0.22)",
    },
    rows: [
      { background: "#ffffff", text: "#042f2e" },
      { background: "rgba(0,0,0,0.26)", text: "#ffffff" },
      { background: "rgba(0,0,0,0.26)", text: "#ffffff" },
      { background: "#99f6e4", text: "#042f2e" },
    ],
  },
  {
    id: "paper",
    name: "Paper",
    swatch: "#efeade",
    style: {
      ...blank,
      backgroundColor: "#efeade",
      titleColor: "#1c1917",
      bioColor: "#57534e",
      slugColor: "#44403c",
      slugBackgroundColor: "rgba(0,0,0,0.06)",
    },
    rows: [
      { background: "#1c1917", text: "#ffffff" },
      { background: "#ffffff", text: "#1c1917" },
      { background: "#ffffff", text: "#1c1917" },
      { background: "#d6d3d1", text: "#1c1917" },
    ],
  },
  {
    id: "ink",
    name: "Ink",
    swatch: "#0a0a0f",
    style: {
      ...blank,
      backgroundColor: "#0a0a0f",
      titleColor: "#ffffff",
      bioColor: "#a1a1aa",
      slugColor: "#e4e4e7",
      slugBackgroundColor: "rgba(255,255,255,0.1)",
    },
    rows: [
      { background: "#ffffff", text: "#0a0a0f" },
      { background: "rgba(255,255,255,0.08)", text: "#ffffff" },
      { background: "rgba(255,255,255,0.08)", text: "#ffffff" },
      { background: "#a78bfa", text: "#1e1b4b" },
    ],
  },
];

/** Link copy that reads true for any handle a visitor happens to type. */
const ROW_TITLES = [
  "Latest drop",
  "This week's newsletter",
  "Everything I use",
  "Work with me",
];

export const DEFAULT_HANDLE = "your-name";

/** `ava-runs` → `Ava Runs`, so the page title tracks the handle as you type. */
export function handleToTitle(handle: string): string {
  return handle
    .split(/[-_.]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

/** Builds the preview profile for the current handle and theme. */
export function buildHeroProfile(handle: string, theme: HeroTheme): Profile {
  const slug = handle || DEFAULT_HANDLE;

  return {
    id: 0,
    slug,
    title: handleToTitle(slug),
    bio: "Everything I'm making, in one place.",
    theme: "",
    avatar: "",
    total_link: ROW_TITLES.length,
    style: theme.style,
    links: ROW_TITLES.map((title, index) => ({
      id: index + 1,
      profile_id: 0,
      Title: title,
      URL: "#",
      icon: "",
      Order: index + 1,
      is_active: true,
      linkStyle: {
        LinkID: index + 1,
        background_color: theme.rows[index].background,
        text_color: theme.rows[index].text,
        font: "",
      },
    })),
  };
}
