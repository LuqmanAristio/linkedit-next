"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchProfileBySlug, Profile } from "@/libs/api/getProfileBySlug";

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
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchData();
    }
  }, [slug]);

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
    <div className="w-full h-[100vh] bg-amber-200">
      <Card className="text-center rounded-none h-full flex flex-col justify-center">
        <CardHeader>
          <Image
            src="/images/profil.jpeg"
            alt="Avatar"
            width={100}
            height={100}
            className="mx-auto"
          />
          <CardTitle className="text-2xl mt-4">{profile.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">{profile.bio}</p>
          <div className="space-y-2 flex items-center justify-center flex-col">
            {profile.links
              .filter((link) => !link.is_active)
              .map((link) => (
                <Button
                  asChild
                  key={`${link.id}-${link.URL}`}
                  className="xl:w-1/4 h-14 rounded-2xl"
                >
                  <Link
                    href={link.URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="mr-2">🌐</span>
                    <h3 className="text-lg">{link.Title}</h3>
                  </Link>
                </Button>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
