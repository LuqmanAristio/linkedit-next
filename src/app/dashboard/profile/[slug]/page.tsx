"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fetchProfileBySlug, Profile } from "@/libs/api/getProfileBySlug";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
// import { useForm } from "react-hook-form";

export default function ProfilePage() {
  const { slug } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newLink, setNewLink] = useState({
    Title: "",
    URL: "",
    Icon: "",
  });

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
                <Button asChild key={`${link.id}-${link.URL}`} className="w-full">
                  <Link
                    href={link.URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="mr-2">🌐</span> {link.Title}
                  </Link>
                </Button>
              ))}
          </div>
        </CardContent>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="mt-6 w-full">
              + Add New Link
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Link</DialogTitle>
              <DialogDescription>
                Fill out the form to add a new link to the profile.
              </DialogDescription>
            </DialogHeader>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const newId = Math.max(...profile.links.map((l) => l.id)) + 1;

                setProfile({
                  ...profile,
                  links: [
                    ...profile.links,
                    {
                      id: newId,
                      profile_id: profile.id,
                      Title: newLink.Title,
                      URL: newLink.URL,
                      Icon: newLink.Icon,
                      Order: profile.links.length + 1,
                      is_active: true,
                    },
                  ],
                });

                setNewLink({ Title: "", URL: "", Icon: "" });
              }}
              className="space-y-4"
            >
              <Input
                placeholder="Title"
                value={newLink.Title}
                onChange={(e) =>
                  setNewLink({ ...newLink, Title: e.target.value })
                }
                required
              />
              <Input
                placeholder="URL"
                value={newLink.URL}
                onChange={(e) =>
                  setNewLink({ ...newLink, URL: e.target.value })
                }
                required
              />
              <Input
                placeholder="Icon (optional)"
                value={newLink.Icon}
                onChange={(e) =>
                  setNewLink({ ...newLink, Icon: e.target.value })
                }
              />
              <Button type="submit" className="w-full">
                Add Link
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </Card>
    </div>
  );
}
