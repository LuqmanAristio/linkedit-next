"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchProfileBySlug, Profile } from "@/libs/api/getProfileBySlug";
import CreateLinkDialog from "@/components/dialog/createLink";
// import { useForm } from "react-hook-form";

export default function ProfilePage() {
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
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchData();
    }
  }, [slug]);

  const refreshProfile = async () => {
    if (!slug) return;
    try {
      const data = await fetchProfileBySlug(slug as string);
      setProfile(data);
    } catch (err) {
      setError(`Failed to fetch profile ${err}`);
    }
  };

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

  return (
    <div className="w-full mx-auto p-6">
      <Card className="text-center">
        <CardHeader>
          <Image
            src="/images/profil.jpeg"
            alt="Avatar"
            width={100}
            height={100}
            className="rounded-full mx-auto"
          />
          <CardTitle className="text-2xl mt-4">{profile.title}</CardTitle>
          <p className="text-muted-foreground">@{profile.slug}</p>
        </CardHeader>
        <CardContent>
          <p className="mb-4">{profile.bio}</p>
          <div className="space-y-2">
            {profile.links
              .filter((link) => !link.is_active)
              .map((link) => (
                <Button asChild key={link.id} className="w-full">
                  <Link
                    href={link.URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="mr-2">
                      {link.icon ? (
                        <Image
                          src={process.env.NEXT_PUBLIC_BACKEND_API_URL + `/` + link.icon}
                          alt="Avatar"
                          width={30}
                          height={50}
                          className="rounded-full mx-auto"
                        />
                      ) : (
                        "🌐"
                      )}
                    </span>{" "}
                    {link.Title}
                  </Link>
                </Button>
              ))}
          </div>
        </CardContent>
        <CreateLinkDialog profile={profile} onSuccess={refreshProfile} />
      </Card>
    </div>
  );
}
