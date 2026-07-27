// linkStores.ts
import { create } from "zustand";
import { fetchLinks, type Link } from "@/api/admin/getLinks";
import { asArray } from "@/lib/safe";

export type { Link };

interface LinkState {
  links: Link[];
  setLinks: (links: Link[]) => void;
  fetchAndSetLinks: (userId: number, token: string) => Promise<void>;
  refetchLinks: (userId: number, token: string) => Promise<void>;
  resetLinks: () => void;
}

export const useLinkStore = create<LinkState>((set, get) => ({
  links: [],

  // Coerced on every write so `links` is never null, whatever a caller passes.
  setLinks: (links) => set({ links: asArray<Link>(links) }),

  fetchAndSetLinks: async (userId, token) => {
    const currentLinks = asArray<Link>(get().links);

    if (currentLinks.length > 0) {
      return;
    }

    try {
      const links = await fetchLinks(userId, token);
      set({ links: asArray<Link>(links) });
    } catch (error) {
      console.error("❌ Failed to fetch and set links:", error);
      set({ links: [] });
    }
  },

  refetchLinks: async (userId: number, token: string) => {
    try {
      const links = await fetchLinks(userId, token);
      set({ links: asArray<Link>(links) });
    } catch (error) {
      console.error("❌ Failed to refetch links:", error);
    }
  },

  resetLinks: () => set({ links: [] }),
}));
