import { create } from "zustand";
import { Profile, fetchProfiles } from "@/api/admin/getProfiles";

interface ProfileState {
  profiles: Profile[];
  setProfiles: (profiles: Profile[]) => void;
  fetchAndSetProfiles: (
    id: number,
    token: string,
    forceRefetch?: boolean
  ) => Promise<void>;
  resetProfiles: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profiles: [],
  setProfiles: (profiles) => set({ profiles }),
  fetchAndSetProfiles: async (id, token, forceRefetch = false) => {
    const currentProfiles = useProfileStore.getState().profiles;

    if (!forceRefetch && currentProfiles.length > 0) {
      // console.log("✅ Profiles already fetched, skipping...");
      return;
    }

    try {
      const profiles = await fetchProfiles(id, token);
      set({ profiles });
    } catch (error) {
      console.error("❌ Failed to fetch and set profiles:", error);
    }
  },

  resetProfiles: () => set({ profiles: [] }),
}));
