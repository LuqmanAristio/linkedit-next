"use client";

import { CardDashboard } from "@/components/card/cardDashboard";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useProfileStore } from "@/stores/profileStores";
import { useEffect } from "react";
import { CardProfile } from "../card/cardProfile";

export default function ProfileComponents() {
  const profiles = useProfileStore((state) => state.profiles);
  const fetchAndSetProfiles = useProfileStore(
    (state) => state.fetchAndSetProfiles
  );

  useEffect(() => {
    const token = getCookie("authToken");
    if (!token) return;

    const decoded = decodeJWT(token);
    const userId = decoded?.user_id;

    if (userId) {
      fetchAndSetProfiles(userId, token);
    }
  }, []);

  return (
    <div className="w-full h-[88vh]">
      <CardDashboard className="w-full h-full">
        <h1 className="font-bold text-3xl">Profile</h1>
        <div className="mt-8 gap-2 flex flex-wrap justify-center">
          {profiles.map((profile, index) => (
            <CardProfile
              key={index}
              slug={profile.slug}
              title={profile.title}
              bio={profile.bio}
              onDelete={() => console.log("Delete", profile.slug)}
            />
          ))}
        </div>
      </CardDashboard>
    </div>
  );
}
