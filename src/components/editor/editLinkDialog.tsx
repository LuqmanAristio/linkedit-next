"use client";

import { ImagePlus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleEditLink } from "@/api/admin/editLink";
import type { Link as LinkType } from "@/api/admin/getProfileBySlug";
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
import { ToggleSwitch } from "@/components/ui/toggleSwitch";
import { mediaUrl } from "@/lib/profileStyle";
import { isValidUrl } from "@/lib/url";

interface EditLinkDialogProps {
  link: LinkType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
}

export function EditLinkDialog({
  link,
  open,
  onOpenChange,
  onSaved,
}: EditLinkDialogProps) {
  const [title, setTitle] = useState(link.Title);
  const [url, setUrl] = useState(link.URL);
  const [isActive, setIsActive] = useState(Boolean(link.is_active));
  const [icon, setIcon] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Reopening should always show the persisted values, not the last aborted edit.
  useEffect(() => {
    if (!open) return;
    setTitle(link.Title);
    setUrl(link.URL);
    setIsActive(Boolean(link.is_active));
    setIcon(null);
    setPreview(null);
  }, [open, link]);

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

    // The API replaces every field on PUT, so always send the complete record.
    const formData = new FormData();
    formData.set("Title", title.trim());
    formData.set("URL", url.trim());
    formData.set("Order", String(link.Order));
    formData.set("IsActive", isActive ? "true" : "false");
    if (icon) formData.set("Icon", icon);

    setSaving(true);
    try {
      await handleEditLink(link.id, formData);
      toast.success("Link updated");
      onOpenChange(false);
      onSaved();
    } catch (error) {
      toast.error("Could not update link", {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setSaving(false);
    }
  };

  const currentIcon = preview ?? mediaUrl(link.icon);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit link</DialogTitle>
            <DialogDescription>
              Changes go live on your public page as soon as you save.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 flex flex-col gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="link-title">Title</Label>
              <Input
                id="link-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="My latest video"
                required
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="link-url">URL</Label>
              <Input
                id="link-url"
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://example.com"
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
              <Label htmlFor="link-icon">Icon</Label>
              <div className="flex items-center gap-3">
                <div className="bg-muted relative size-14 shrink-0 overflow-hidden rounded-full ring-1 ring-black/5">
                  {currentIcon ? (
                    <Image
                      src={currentIcon}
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
                <div className="min-w-0 flex-1">
                  <Input
                    id="link-icon"
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      setIcon(file);
                      setPreview(URL.createObjectURL(file));
                    }}
                  />
                  {icon && (
                    <button
                      type="button"
                      onClick={() => {
                        setIcon(null);
                        setPreview(null);
                      }}
                      className="text-muted-foreground hover:text-foreground mt-1.5 inline-flex cursor-pointer items-center gap-1 text-xs"
                    >
                      <Trash2 className="size-3" />
                      Discard new icon
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-muted/50 flex items-center justify-between rounded-lg border px-3 py-2.5">
              <div>
                <p className="text-sm font-medium">Visible on your page</p>
                <p className="text-muted-foreground text-xs">
                  Hidden links stay saved but are not shown to visitors.
                </p>
              </div>
              <ToggleSwitch
                checked={isActive}
                onCheckedChange={setIsActive}
                label="Visible on your page"
              />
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
              {saving ? <span className="loader" /> : "Save link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
