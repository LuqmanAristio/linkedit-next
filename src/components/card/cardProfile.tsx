"use client";

import {
  Check,
  Copy,
  Eye,
  Link2,
  MoreHorizontal,
  Pencil,
  Share2,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { HandleDeleteProfile } from "@/api/admin/deleteProfile";
import { ConfirmDialog } from "@/components/dialog/confirmDialog";
import { ShareDialog } from "@/components/profile/shareDialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { avatarUrl } from "@/lib/profileStyle";
import { displayProfileUrl, publicProfileUrl } from "@/lib/publicUrl";

interface CardProfileProps {
  slug: string;
  title: string;
  bio: string;
  avatar: string;
  views?: number;
  linkCount?: number;
  onDeleted?: () => void;
}

export function CardProfile({
  avatar,
  slug,
  title,
  bio,
  views = 0,
  linkCount = 0,
  onDeleted,
}: CardProfileProps) {
  const [deleting, setDeleting] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicProfileUrl(slug));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const handleDelete = async () => {
    const success = await HandleDeleteProfile(slug, () => {});
    if (!success) {
      toast.error("Could not delete this page");
      throw new Error("delete failed");
    }
    toast.success("Page deleted");
    onDeleted?.();
  };

  return (
    <>
      <div className="bg-card group flex flex-col rounded-xl border p-5 shadow-xs transition-shadow hover:shadow-md">
        <div className="flex items-start gap-3">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
            <Image
              src={avatarUrl(avatar)}
              alt=""
              fill
              sizes="48px"
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{title || `@${slug}`}</p>
            <p className="text-muted-foreground truncate text-xs">@{slug}</p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`More actions for ${slug}`}
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/dashboard/profile/${slug}`}>
                  <Pencil className="size-4" />
                  Edit page
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSharing(true)}>
                <Share2 className="size-4" />
                Share
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setDeleting(true)}
              >
                <Trash2 className="size-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <p className="text-muted-foreground mt-3 line-clamp-2 min-h-9 text-sm">
          {bio || "No bio yet."}
        </p>

        <div className="text-muted-foreground mt-3 flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <Eye className="size-3.5" />
            {views.toLocaleString()} views
          </span>
          <span className="flex items-center gap-1.5">
            <Link2 className="size-3.5" />
            {linkCount} links
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="bg-muted/60 hover:bg-accent mt-4 flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition-colors"
        >
          <span className="text-muted-foreground truncate font-mono text-xs">
            {displayProfileUrl(slug)}
          </span>
          {copied ? (
            <Check className="text-success size-3.5 shrink-0" />
          ) : (
            <Copy className="size-3.5 shrink-0 opacity-60" />
          )}
        </button>

        <div className="mt-4 flex gap-2">
          <Button className="flex-1" asChild>
            <Link href={`/dashboard/profile/${slug}`}>
              <Pencil className="size-4" />
              Edit
            </Link>
          </Button>
          <Button variant="outline" className="flex-1" asChild>
            <a href={`/${slug}`} target="_blank" rel="noreferrer">
              Visit
            </a>
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title="Delete this page?"
        description={
          <>
            <strong>@{slug}</strong> and all of its links will be permanently
            removed. Anyone visiting the link will see a 404.
          </>
        }
        confirmLabel="Delete page"
        onConfirm={handleDelete}
      />

      <ShareDialog slug={slug} open={sharing} onOpenChange={setSharing} />
    </>
  );
}
