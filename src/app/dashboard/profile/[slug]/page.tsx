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
import { Pencil, Trash2 } from "lucide-react";

import * as DialogPrimitive from "@radix-ui/react-dialog";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ProfilePage() {
  const { slug } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);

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

  const handleDelete = async (id: number) => {
    console.log("Deleting link with ID:", id);
    closeRef.current?.click();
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

  const activeLinks = profile.links.filter((link) => link.is_active);
  const inactiveLinks = profile.links.filter((link) => !link.is_active);

  return (
    <div className="w-full mx-auto p-6">
      <Card className="text-center">
        <CardHeader>
          <Image
            src={process.env.NEXT_PUBLIC_BACKEND_API_URL + `/` + profile.avatar}
            alt="Avatar"
            width={100}
            height={100}
            className="rounded-full mx-auto"
          />
          <CardTitle className="text-2xl mt-4 relative">
            {profile.title || "(empty)"}
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="absolute ml-2 h-8 w-fit p-0 border-none shadow-none"
                >
                  <Pencil size={18} />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Title</DialogTitle>
                </DialogHeader>
                <div className="flex justify-end gap-2 pt-4">
                  <DialogPrimitive.Close
                    ref={closeRef}
                    className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </DialogPrimitive.Close>
                  <Button className="cursor-pointer">Save</Button>
                </div>
              </DialogContent>
            </Dialog>
          </CardTitle>
          <p className="text-muted-foreground">@{profile.slug}</p>
        </CardHeader>
        <CardContent>
          <p className="mb-4">{profile.bio}</p>
          {/* Active Links Section */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Active Links</h2>
            {activeLinks.length > 0 ? (
              activeLinks.map((link) => (
                <div
                  key={link.id}
                  className="w-full flex items-center justify-center mt-2 space-x-2"
                >
                  <Button asChild className="w-3/4 h-12" variant="outline">
                    <Link
                      href={link.URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="mr-2">
                        {link.icon ? (
                          <Image
                            src={
                              process.env.NEXT_PUBLIC_BACKEND_API_URL +
                              `/` +
                              link.icon
                            }
                            alt="Avatar"
                            width={40}
                            height={50}
                            className="rounded-full mx-auto"
                          />
                        ) : (
                          ""
                        )}
                      </span>{" "}
                      {link.Title}
                    </Link>
                  </Button>
                  <Button variant="outline" className="h-12 w-fit px-4 gap-2">
                    <Pencil size={18} />
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="destructive"
                        className="h-12 w-fit px-4 gap-2 cursor-pointer"
                      >
                        <Trash2 size={18} />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>
                          Are you sure you want to delete?
                        </DialogTitle>
                      </DialogHeader>
                      <div className="text-sm text-gray-500">
                        This action cannot be undone. This will permanently
                        delete <strong>{link.Title}</strong> link.
                      </div>
                      <div className="flex justify-end gap-2 pt-4">
                        <DialogPrimitive.Close
                          ref={closeRef}
                          className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Cancel
                        </DialogPrimitive.Close>
                        <Button
                          variant="destructive"
                          className="cursor-pointer"
                          onClick={() => handleDelete(link.id)}
                        >
                          Yes, delete
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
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
                <div
                  key={link.id}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Button asChild className="w-3/4 h-12">
                    <Link
                      href={link.URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="mr-2">
                        {link.icon ? (
                          <Image
                            src={
                              process.env.NEXT_PUBLIC_BACKEND_API_URL +
                              `/` +
                              link.icon
                            }
                            alt="Avatar"
                            width={40}
                            height={50}
                            className="rounded-full mx-auto"
                          />
                        ) : (
                          ""
                        )}
                      </span>{" "}
                      {link.Title}
                    </Link>
                  </Button>
                  <Button variant="outline" className="h-12 w-fit px-4 gap-2">
                    <Pencil size={18} />
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="destructive"
                        className="h-12 w-fit px-4 gap-2 cursor-pointer"
                      >
                        <Trash2 size={18} />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>
                          Are you sure you want to delete?
                        </DialogTitle>
                      </DialogHeader>
                      <div className="text-sm text-gray-500">
                        This action cannot be undone. This will permanently
                        delete <strong>{link.Title}</strong> link.
                      </div>
                      <div className="flex justify-end gap-2 pt-4">
                        <DialogPrimitive.Close
                          ref={closeRef}
                          className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Cancel
                        </DialogPrimitive.Close>
                        <Button
                          variant="destructive"
                          className="cursor-pointer"
                          onClick={() => handleDelete(link.id)}
                        >
                          Yes, delete
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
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
