import { create } from "zustand";
import { Profile, fetchProfiles } from "@/api/admin/getProfiles";
import { asArray } from "@/lib/safe";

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

  // Coerced on every write so `profiles` is never null, whatever a caller passes.
  setProfiles: (profiles) => set({ profiles: asArray<Profile>(profiles) }),

  fetchAndSetProfiles: async (id, token, forceRefetch = false) => {
    const currentProfiles = asArray<Profile>(
      useProfileStore.getState().profiles
    );

    if (!forceRefetch && currentProfiles.length > 0) {
      return;
    }

    try {
      const profiles = await fetchProfiles(id, token);
      set({ profiles: asArray<Profile>(profiles) });
    } catch (error) {
      console.error("❌ Failed to fetch and set profiles:", error);
      set({ profiles: [] });
    }
  },

  resetProfiles: () => set({ profiles: [] }),
}));
