"use client";

import { Camera } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleEditUser } from "@/api/admin/editUser";
import { handleEditUserImage } from "@/api/admin/editUserImage";
import { fetchUser } from "@/api/admin/useUser";
import { CardDashboard } from "@/components/card/cardDashboard";
import { SkeletonSettings } from "@/components/loading/skeletonLoading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSession } from "@/hooks/useSession";
import { avatarUrl } from "@/lib/profileStyle";
import { useUserStore } from "@/stores/userStores";

export default function Settings() {
  const { user, setUser } = useUserStore();
  const { session, ready } = useSession();

  const [name, setName] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // The sidebar normally fills the store, but a direct visit needs its own fetch.
  useEffect(() => {
    if (!ready || !session || user) return;
    fetchUser(session.userId, session.token).catch(() =>
      toast.error("Could not load your account")
    );
  }, [ready, session, user]);

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  const dirty = Boolean(user && (name !== user.name || avatarFile));

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!user || !dirty) return;

    setSaving(true);
    try {
      if (name !== user.name) {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", user.email);
        const ok = await handleEditUser(formData);
        if (!ok) throw new Error("Failed to save your name");
      }

      if (avatarFile) {
        const formData = new FormData();
        formData.append("avatar", avatarFile);
        const ok = await handleEditUserImage(user.email, formData);
        if (!ok) throw new Error("Failed to upload your picture");
      }

      if (session) {
        await fetchUser(session.userId, session.token);
      } else {
        setUser({ ...user, name });
      }

      setAvatarFile(null);
      setAvatarPreview(null);
      toast.success("Account updated");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save changes"
      );
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <SkeletonSettings />;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Account</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Your details across every page you own.
        </p>
      </div>

      <CardDashboard>
        <form onSubmit={handleSave} className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <Label
              htmlFor="user-avatar"
              className="group ring-border relative size-20 shrink-0 cursor-pointer overflow-hidden rounded-full ring-2"
            >
              <Image
                src={avatarPreview ?? avatarUrl(user.avatar)}
                alt="Your profile picture"
                fill
                sizes="80px"
                className="object-cover"
                unoptimized
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Camera className="size-5" />
              </span>
            </Label>
            <input
              id="user-avatar"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setAvatarFile(file);
                setAvatarPreview(URL.createObjectURL(file));
              }}
            />
            <div>
              <p className="text-sm font-medium">Profile picture</p>
              <p className="text-muted-foreground text-xs">
                Click the photo to choose a new one.
              </p>
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="user-name">Name</Label>
            <Input
              id="user-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="user-email">Email</Label>
            <Input id="user-email" value={user.email} disabled />
            <p className="text-muted-foreground text-xs">
              Email is used to sign in and cannot be changed here.
            </p>
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={!dirty || saving}>
              {saving ? <span className="loader" /> : "Save changes"}
            </Button>
          </div>
        </form>
      </CardDashboard>
    </div>
  );
}
