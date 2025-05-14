"use client";

import { CardDashboard } from "@/components/card/cardDashboard";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useProfileStore } from "@/stores/profileStores";
import { useEffect, useState } from "react";
import { CardProfile } from "../card/cardProfile";
import CreateProfile from "@/components/dialog/createProfile";
import { SkeletonCardProfile } from "../loading/skeletonLoading";

export default function ProfileComponents() {
  const profiles = useProfileStore((state) => state.profiles);
  const fetchAndSetProfiles = useProfileStore(
    (state) => state.fetchAndSetProfiles
  );
  const [shouldRefetch, setShouldRefetch] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getCookie("authToken");
    if (!token) return;

    const decoded = decodeJWT(token);
    const userId = decoded?.user_id;

    if (userId) {
      fetchAndSetProfiles(userId, token, shouldRefetch);
      setShouldRefetch(false);
    }
  }, [shouldRefetch]);

  useEffect(() => {
    if (profiles.length > 0) {
      setLoading(false);
    }
  }, [profiles]);

  return (
    <div className="w-full h-[88vh]">
      <CardDashboard className="w-full h-full">
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-3xl">Profile</h1>
          <CreateProfile></CreateProfile>
        </div>
        <div className="mt-8 gap-2 flex flex-wrap justify-start">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <SkeletonCardProfile key={index} />
              ))
            : profiles.map((profile, index) => (
                <CardProfile
                  key={index}
                  slug={profile.slug}
                  title={profile.title}
                  bio={profile.bio}
                  avatar={profile.avatar}
                  onDeleted={() => setShouldRefetch((prev) => !prev)}
                />
              ))}
        </div>
      </CardDashboard>
    </div>
  );
}
