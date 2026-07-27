"use client";

import type { Profile } from "@/api/admin/getProfileBySlug";
import { PhonePreview } from "@/components/profile/phonePreview";
import { ProfileRenderer } from "@/components/profile/profileRenderer";

/**
 * The hero mockup is a real ProfileRenderer with sample data, so the marketing
 * page can never show something the product doesn't actually produce.
 */
const SAMPLE: Profile = {
  id: 0,
  slug: "avaruns",
  title: "Ava Runs",
  bio: "Marathon coach · training plans, gear picks and weekly notes.",
  theme: "",
  avatar: "",
  total_link: 4,
  style: {
    backgroundColor: "",
    backgroundGradient: "linear-gradient(160deg, #2e1065, #7c3aed 55%, #ec4899)",
    backgroundImage: "",
    titleColor: "#ffffff",
    bioColor: "#ede9fe",
    slugColor: "#ffffff",
    titleBackgroundColor: "",
    bioBackgroundColor: "",
    slugBackgroundColor: "rgba(255,255,255,0.18)",
    font: "",
  },
  links: [
    {
      id: 1,
      profile_id: 0,
      Title: "12-week marathon plan",
      URL: "#",
      icon: "",
      Order: 1,
      is_active: true,
      linkStyle: {
        LinkID: 1,
        background_color: "#ffffff",
        text_color: "#2e1065",
        font: "",
      },
    },
    {
      id: 2,
      profile_id: 0,
      Title: "This week's newsletter",
      URL: "#",
      icon: "",
      Order: 2,
      is_active: true,
      linkStyle: {
        LinkID: 2,
        background_color: "rgba(255,255,255,0.16)",
        text_color: "#ffffff",
        font: "",
      },
    },
    {
      id: 3,
      profile_id: 0,
      Title: "My shoe rotation",
      URL: "#",
      icon: "",
      Order: 3,
      is_active: true,
      linkStyle: {
        LinkID: 3,
        background_color: "rgba(255,255,255,0.16)",
        text_color: "#ffffff",
        font: "",
      },
    },
    {
      id: 4,
      profile_id: 0,
      Title: "Book a coaching call",
      URL: "#",
      icon: "",
      Order: 4,
      is_active: true,
      linkStyle: {
        LinkID: 4,
        background_color: "#f9a8d4",
        text_color: "#500724",
        font: "",
      },
    },
  ],
};

export function HeroPreview() {
  return (
    <PhonePreview className="animate-float">
      <ProfileRenderer profile={SAMPLE} density="compact" interactive={false} />
    </PhonePreview>
  );
}
