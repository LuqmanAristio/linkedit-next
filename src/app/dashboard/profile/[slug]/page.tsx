"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchProfileBySlug, Profile } from "@/api/admin/getProfileBySlug";
import CreateLinkDialog from "@/components/dialog/createLink";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import EditFieldDialog from "@/components/dialog/editProfile";
import { Input } from "@/components/ui/input";
import { LinkCard } from "@/components/card/cardLink";
import { handleEditProfile } from "@/api/admin/editProfile";

export default function ProfilePage() {
  const { slug } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const [shouldRefetch, setShouldRefetch] = useState(false);
  const [prevTitle, setPrevTitle] = useState<string | null>(null);
  const [prevBio, setPrevBio] = useState<string | null>(null);
  const isFirstRender = React.useRef(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchProfileBySlug(slug as string);
        setProfile(data);
        setShouldRefetch(false);
      } catch (err) {
        setError(`Failed to fetch profile ${err}`);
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
    }
  };

  useEffect(() => {
    if (!profile) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      setPrevTitle(profile.title);
      setPrevBio(profile.bio);
      return;
    }

    const updateProfile = async () => {
      const success = await handleEditProfile(
        profile.slug,
        profile.title,
        profile.bio,
        profile.avatar,
        profile.theme
      );

      if (!success) {
        console.error("Failed to update profile");
      }
    };

    if (profile.title !== prevTitle || profile.bio !== prevBio) {
      updateProfile();
      setPrevTitle(profile.title);
      setPrevBio(profile.bio);
    }
  }, [profile?.title, profile?.bio]);

  if (loading) {
    return (
      <div className="p-4">
        <h1>Loading...</h1>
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
      <Card className="relative text-center">
        {/* <Button className="absolute top-6 right-6 cursor-pointer">
          Save Changes
        </Button> */}
        <Button
          className="absolute top-6 left-6 cursor-pointer"
          variant={"outline"}
        >
          <Link href={`/dashboard/profile`}>Back</Link>
        </Button>
        <CardHeader>
          <Dialog>
            <DialogTrigger className="w-fit mx-auto">
              <Image
                src={
                  process.env.NEXT_PUBLIC_BACKEND_API_URL + `/` + profile.avatar
                }
                alt="Avatar"
                width={100}
                height={100}
                className="rounded-full cursor-pointer mx-auto"
                onClick={() => {
                  // Handle avatar click
                }}
              />
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile Image</DialogTitle>
              </DialogHeader>

              <Image
                src={
                  process.env.NEXT_PUBLIC_BACKEND_API_URL + `/` + profile.avatar
                }
                alt="Avatar"
                width={200}
                height={200}
                className="rounded-full cursor-pointer mt-6 mx-auto"
                onClick={() => {
                  // Handle avatar click
                }}
              />

              <Input type="file" accept="image/*" />

              <div className="flex justify-end gap-2 pt-4">
                <DialogPrimitive.Close
                  ref={closeRef}
                  className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </DialogPrimitive.Close>
                <Button>Save</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button asChild variant="link" className="w-fit mx-auto">
            <Link
              href={`/${profile.slug}`}
              className="text-lg font-bold text-muted-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              @{profile.slug}
            </Link>
          </Button>
          <CardTitle className="text-2xl mx-auto mt-4 w-2/4 relative flex items-center justify-center">
            <EditFieldDialog
              label="Title"
              value={profile.title || ""}
              onSave={(newValue: string) => {
                // update profile title logic here
                setProfile({ ...profile, title: newValue });
              }}
              placeholder="Enter new title"
              titleFontSize="lg"
              contentFontSize="base"
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full flex items-center justify-center">
            <EditFieldDialog
              label="Bio"
              value={profile.bio || ""}
              onSave={(newValue: string) => {
                // update profile title logic here
                setProfile({ ...profile, bio: newValue });
              }}
              placeholder="Enter new bio"
              titleFontSize="base"
              contentFontSize="sm"
            />
          </div>

          {/* Active Links Section */}
          <div className="mb-6 mt-10">
            <h2 className="text-lg font-semibold mb-2">Active Links</h2>
            {activeLinks.length > 0 ? (
              activeLinks.map((link) => (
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
