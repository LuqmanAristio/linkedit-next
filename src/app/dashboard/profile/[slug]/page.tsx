"use client";

import { handleEditProfile } from "@/api/admin/editProfile";
import { handleEditProfileStyle } from "@/api/admin/editProfileStyle";
import { fetchProfileBySlug, Profile } from "@/api/admin/getProfileBySlug";
import { LinkCard } from "@/components/card/cardLink";
import CreateLinkDialog from "@/components/dialog/createLink";
import EditFieldDialog from "@/components/dialog/editProfile";
import EditProfileBackgroundDialog from "@/components/dialog/editProfileBackground";
import EditProfileImageDialog from "@/components/dialog/editProfileImage";
import ProfileDisplay from "@/components/dialog/profileDisplay";
import { SkeletonProfileSlug } from "@/components/loading/skeletonLoading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useIsMobile } from "@/hooks/use-mobile";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as React from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function ProfilePage() {
  const { slug } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shouldRefetch, setShouldRefetch] = useState(false);
  const [prevTitle, setPrevTitle] = useState<string | null>(null);
  const [prevBio, setPrevBio] = useState<string | null>(null);
  const [prevStyle, setPrevStyle] = useState(profile?.style);

  const isFirstRender = React.useRef(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProfileBySlug(slug as string);
        setProfile(data);
        setShouldRefetch(false);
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
  }, [slug, shouldRefetch]);

  const refreshProfile = async () => {
    if (!slug) return;
    try {
      const data = await fetchProfileBySlug(slug as string);
      setProfile(data);
    } catch (err) {
      setError(`Failed to fetch profile ${err}`);
      toast.error(`Failed to fetch profile: ${err}`, {
        position: `top-right`,
      });
    }
  };

  useEffect(() => {
    if (!profile) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      setPrevTitle(profile.title);
      setPrevBio(profile.bio);
      setPrevStyle(profile.style);
      return;
    }

    const isStyleChanged =
      JSON.stringify(profile.style) !== JSON.stringify(prevStyle);

    const updateProfile = async () => {
      const success = await handleEditProfile(
        profile.slug,
        profile.title,
        profile.bio,
        profile.avatar,
        profile.theme
      );

      if (!success) {
        toast.error(`Failed to update profile`, {
          position: `top-right`,
        });
      }

      toast.success(`Success updating profile info!`, {
        position: `top-right`,
      });
    };

    const updateStyleProfile = async () => {
      const success = await handleEditProfileStyle(
        profile.id,
        profile.style.backgroundColor,
        profile.style.titleColor,
        profile.style.bioColor,
        profile.style.font,
        profile.style.backgroundImage,
        profile.style.slugColor,
        profile.style.slugBackgroundColor,
        profile.style.titleBackgroundColor,
        profile.style.bioBackgroundColor,
        profile.style.backgroundGradient,
      );

      if (!success) {
        toast.error(`Failed to update profile style`, {
          position: `top-right`,
        });
      }

      toast.success(`Success updating profile style!`, {
        position: `top-right`,
      });
    };

    if (profile.title !== prevTitle || profile.bio !== prevBio) {
      updateProfile();
      setPrevTitle(profile.title);
      setPrevBio(profile.bio);
    }

    if (isStyleChanged) {
      updateStyleProfile();
    }
  }, [
    profile?.title,
    profile?.bio,
    profile?.style.titleColor,
    profile?.style.bioColor,
    profile?.style.slugColor,
    profile?.style.titleBackgroundColor,
    profile?.style.slugBackgroundColor,
    profile?.style.bioBackgroundColor,
  ]);

  if (loading) {
    return (
      <div className="w-full">
        <SkeletonProfileSlug />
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

  const activeLinks = profile.links.filter((link) => link.is_active);
  const inactiveLinks = profile.links.filter((link) => !link.is_active);

  return (
    <div className="w-full mx-auto">
      <Card
        className="relative text-center"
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
      >
        {profile && (
          <EditProfileBackgroundDialog
            setShouldRefetch={setShouldRefetch}
            id={profile.id}
            color={profile.style.backgroundColor}
            image={profile.style.backgroundImage}
          />
        )}
        {profile && !isMobile && <ProfileDisplay profile={profile} />}
        <Button
          className="absolute top-6 left-6 cursor-pointer"
          variant={"outline"}
        >
          <Link href={`/dashboard/profile`}>
            {isMobile ? <ChevronLeft /> : `Back`}
          </Link>
        </Button>
        <CardHeader>
          <EditProfileImageDialog
            slug={profile.slug}
            avatar={profile.avatar}
            setShouldRefetch={setShouldRefetch}
          />
          <CardTitle className="text-2xl mx-auto mt-2 w-2/4 relative flex items-center justify-center">
            <EditFieldDialog
              label="Slug"
              value={profile.slug || ""}
              onSave={(
                newValue: string,
                newColor?: string,
                newColorBg?: string
              ) => {
                // console.log(newColor, newColorBg);
                setProfile({
                  ...profile,
                  slug: newValue,
                  style: {
                    ...profile.style,
                    slugColor: newColor,
                    slugBackgroundColor: newColorBg,
                  },
                });
              }}
              titleFontSize="lg"
              contentFontSize="base"
              color={profile.style.slugColor}
              bgcolor={profile.style.slugBackgroundColor}
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full flex flex-col gap-2 items-center justify-center">
            <EditFieldDialog
              label="Title"
              value={profile.title || ""}
              onSave={(
                newValue: string,
                newColor?: string,
                newColorBg?: string
              ) => {
                setProfile({
                  ...profile,
                  title: newValue,
                  style: {
                    ...profile.style,
                    titleColor: newColor || "",
                    titleBackgroundColor: newColorBg,
                  },
                });
              }}
              placeholder="Enter new title"
              titleFontSize="lg"
              contentFontSize="base"
              color={profile.style.titleColor}
              bgcolor={profile.style.titleBackgroundColor}
            />
            <EditFieldDialog
              label="Bio"
              value={profile.bio || ""}
              onSave={(
                newValue: string,
                newColor?: string,
                newColorBg?: string
              ) => {
                setProfile({
                  ...profile,
                  bio: newValue,
                  style: {
                    ...profile.style,
                    bioColor: newColor || "",
                    bioBackgroundColor: newColorBg,
                  },
                });
              }}
              placeholder="Enter new bio"
              titleFontSize="base"
              contentFontSize="sm"
              color={profile.style.bioColor}
              bgcolor={profile.style.bioBackgroundColor}
            />
          </div>

          {/* Active Links Section */}
          <div className="mb-6 mt-10">
            <h2 className="text-lg font-semibold mb-2">Active Links</h2>
            {activeLinks.length > 0 ? (
              [...activeLinks]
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
                    setShouldRefetch={setShouldRefetch}
                  />
                ))
            ) : (
              <div className="text-center text-gray-500">No active links</div>
            )}
          </div>

          {/* Inactive Links Section */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Inactive Links</h2>
            {inactiveLinks.length > 0 ? (
              inactiveLinks.map((link) => (
                <LinkCard
                  key={link.id}
                  link={link}
                  setShouldRefetch={setShouldRefetch}
                />
              ))
            ) : (
              <div className="text-center text-gray-500">No inactive links</div>
            )}
          </div>
        </CardContent>
        <CreateLinkDialog profile={profile} onSuccess={refreshProfile} />
      </Card>
    </div>
  );
}
