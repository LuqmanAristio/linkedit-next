// linkStores.ts
import { create } from "zustand";
import { fetchLinks } from "@/api/admin/getLinks";

export interface Link {
  profile_id: number;
  title: string;
  url: string;
  icon: string;
  is_active: boolean;
  total_click: number;
}

interface LinkState {
  links: Link[];
  setLinks: (links: Link[]) => void;
  fetchAndSetLinks: (userId: number, token: string) => Promise<void>;
  refetchLinks: (userId: number, token: string) => Promise<void>;
  resetLinks: () => void;
}

export const useLinkStore = create<LinkState>((set, get) => ({
  links: [],
  setLinks: (links) => set({ links }),

  fetchAndSetLinks: async (userId, token) => {
    const currentLinks = get().links ?? [];

    if (currentLinks.length > 0) {
      return;
    }

    try {
      const links = await fetchLinks(userId, token);
      set({ links });
    } catch (error) {
      console.error("❌ Failed to fetch and set links:", error);
    }
  },

  refetchLinks: async (userId: number, token: string) => {
    try {
      const links = await fetchLinks(userId, token);
      set({ links });
    } catch (error) {
      console.error("❌ Failed to refetch links:", error);
    }
  },

  resetLinks: () => set({ links: [] }),
}));
