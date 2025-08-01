"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchProfileBySlug, Profile } from "@/api/admin/getProfileBySlug";
import { LinkCard } from "@/components/card/cardLink";
import { toast } from "sonner";
import ShakeButton from "@/components/card/shakeButton";
import { SkeletonPublicProfile } from "@/components/loading/skeletonLoading";
import { HandleCreateProfileView } from "@/api/admin/addView";

export default function PublicProfile() {
  const { slug } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProfileBySlug(slug as string);
        setProfile(data);
      } catch (err) {
        setError(`Failed to fetch profile ${err}`);
        toast.error(`Failed to fetch profile: ${err}`, {
          position: `top-right`,
        });
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchData();
    }
  }, [slug]);

  useEffect(() => {
    if (profile?.id) {
      HandleCreateProfileView(profile.id);
    }
  }, [profile?.id]);

  if (loading) {
    return (
      <div className="w-full h-full">
        <SkeletonPublicProfile />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <h1>{error}</h1>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-4">
        <h1>404 - Profile not found</h1>
      </div>
    );
  }

  return (
    <div className="w-full h-[100vh]">
      <Card
        style={{
          backgroundColor:
            profile.style?.backgroundGradient || profile.style?.backgroundImage
              ? undefined
              : profile.style?.backgroundColor || "#ffffff",
          backgroundImage: profile.style?.backgroundGradient
            ? profile.style.backgroundGradient
            : profile.style?.backgroundImage
              ? `url(${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${profile.style.backgroundImage})`
              : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        className="shadow-none border-none text-center rounded-none h-full flex flex-col justify-start relative"
      >
        <CardHeader className="mt-10">
          <div className="w-[150px] h-[150px] rounded-full overflow-hidden mx-auto object-cover">
            <Image
              src={
                profile.avatar == null || profile.avatar == ""
                  ? `/images/profil.jpeg`
                  : process.env.NEXT_PUBLIC_BACKEND_API_URL +
                    `/` +
                    profile.avatar
              }
              alt="Avatar"
              width={150}
              height={150}
              className="w-full h-full object-cover"
              priority={true}
            />
          </div>
          <CardTitle
            style={{
              color: profile.style.slugColor,
              backgroundColor: profile.style.slugBackgroundColor,
            }}
            className="text-lg w-fit mx-auto px-2 py-1 rounded-md mt-2 font-bold"
          >
            @{profile.slug}
          </CardTitle>
          <CardTitle
            style={{
              color: profile.style.titleColor,
              backgroundColor: profile.style.titleBackgroundColor,
            }}
            className="text-xl mt-4 w-fit mx-auto px-4 py-1 rounded-md"
          >
            {profile.title}
          </CardTitle>
          <p
            style={{
              color: profile.style.bioColor,
              backgroundColor: profile.style.bioBackgroundColor,
            }}
            className="w-fit text-sm lg:text-base mx-auto px-4 py-1 rounded-md mt-2"
          >
            {profile.bio}
          </p>
        </CardHeader>
        <CardContent className="mb-20">
          <div className="space-y-2 flex lg:w-2/5 w-full mx-auto items-center justify-center flex-col">
            {profile.links
              .filter((link) => link.is_active)
              .sort((a, b) => {
                if (a.Order !== b.Order) {
                  return a.Order - b.Order;
                }
                return a.Title.localeCompare(b.Title);
              })
              .map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  profileId={profile.id}
                  showActions={false}
                  isPublic={true}
                />
              ))}
          </div>
        </CardContent>
        <ShakeButton slug={profile.slug} />
      </Card>
    </div>
  );
}
