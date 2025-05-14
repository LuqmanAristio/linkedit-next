"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchProfileBySlug, Profile } from "@/api/admin/getProfileBySlug";
import { LinkCard } from "@/components/card/cardLink";
import { toast } from "sonner";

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
    <div className="w-full h-[100vh]">
      <Card className="text-center rounded-none h-full flex flex-col justify-start relative">
        <CardHeader className="mt-10">
          <div className="w-[150px] h-[150px] rounded-full overflow-hidden mx-auto object-cover">
            <Image
              src={
                process.env.NEXT_PUBLIC_BACKEND_API_URL + `/` + profile.avatar
              }
              alt="Avatar"
              width={150}
              height={150}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <CardTitle className="text-2xl mt-4">{profile.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">{profile.bio}</p>
          <div className="space-y-2 flex w-2/5 mx-auto items-center justify-center flex-col">
            {profile.links
              .filter((link) => link.is_active)
              .sort((a, b) => {
                if (a.Order !== b.Order) {
                  return a.Order - b.Order;
                }
                return a.Title.localeCompare(b.Title);
              })
              .map((link) => (
                <LinkCard key={link.id} link={link} showActions={false} />
              ))}
          </div>
        </CardContent>
        <div className="absolute flex flex-col justify-center items-center bottom-6 left-1/2 transform -translate-x-1/2">
          <Button className=" rounded-3xl px-8 py-6 w-fit">
            <Link className="text-base" href={`/auth/register`}>
              Join {profile.slug} on{" "}
              <span className="font-bold">Linkedit here!</span>
            </Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
