"use client";

import { ImagePlus } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { CreatedLink, HandleCreateLink } from "@/api/admin/createLink";
import { handleEditLink } from "@/api/admin/editLink";
import type { Profile } from "@/api/admin/getProfileBySlug";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { isValidUrl } from "@/lib/url";
import { useLinkStore } from "@/stores/linkStores";

interface CreateLinkDialogProps {
  profile: Profile;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: () => void;
}

export function CreateLinkDialog({
  profile,
  open,
  onOpenChange,
  onCreated,
}: CreateLinkDialogProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [icon, setIcon] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const { refetchLinks } = useLinkStore();

  useEffect(() => {
    if (open) return;
    setTitle("");
    setUrl("");
    setIcon(null);
    setPreview(null);
  }, [open]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const urlError = url.trim() !== "" && !isValidUrl(url);
  const canSave = title.trim() !== "" && url.trim() !== "" && !urlError;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    const created = await HandleCreateLink(
      {
        Title: title.trim(),
        URL: url.trim(),
        ProfileID: profile.id,
        Icon: icon,
      },
      () => {}
    );

    if (!created) {
      setSaving(false);
      toast.error("Could not create the link");
      return;
    }

    // The API stamps every new link with order 1, so push it to the end here.
    await appendToEnd(profile, created);

    const token = getCookie("authToken");
    const userId = token ? decodeJWT(token)?.user_id : null;
    if (token && userId) await refetchLinks(userId, token);

    setSaving(false);
    toast.success("Link added");
    onOpenChange(false);
    onCreated();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add a link</DialogTitle>
            <DialogDescription>
              It appears at the bottom of your page — drag it anywhere
              afterwards.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 flex flex-col gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="new-link-title">Title</Label>
              <Input
                id="new-link-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="My YouTube channel"
                autoFocus
                required
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="new-link-url">URL</Label>
              <Input
                id="new-link-url"
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://youtube.com/@me"
                aria-invalid={urlError}
                required
              />
              {urlError && (
                <p className="text-destructive text-xs">
                  Enter a full URL including https://
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="new-link-icon">Icon (optional)</Label>
              <div className="flex items-center gap-3">
                <div className="bg-muted relative size-14 shrink-0 overflow-hidden rounded-full ring-1 ring-black/5">
                  {preview ? (
                    <Image
                      src={preview}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <ImagePlus className="text-muted-foreground absolute inset-0 m-auto size-5" />
                  )}
                </div>
                <Input
                  id="new-link-icon"
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (!file) return;
                    setIcon(file);
                    setPreview(URL.createObjectURL(file));
                  }}
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-6 gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving || !canSave}>
              {saving ? <span className="loader" /> : "Add link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/**
 * `POST /api/links` hardcodes `Order: 1`, which would put every new link at the
 * top and scramble the list. Follow up with a PUT that moves it to the end.
 */
async function appendToEnd(profile: Profile, created: CreatedLink) {
  const nextOrder =
    profile.links.reduce((max, link) => Math.max(max, link.Order), 0) + 1;
  if (created.Order === nextOrder) return;

  const formData = new FormData();
  formData.set("Title", created.Title);
  formData.set("URL", created.URL);
  formData.set("Order", String(nextOrder));
  formData.set("IsActive", created.is_active ? "true" : "false");

  try {
    await handleEditLink(created.id, formData);
  } catch {
    // Position is cosmetic — the link itself already saved.
  }
}
