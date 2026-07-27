"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Link2,
  MoreHorizontal,
  Palette,
  Pencil,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

import { HandleDeleteLink } from "@/api/admin/deleteLink";
import { handleEditLink } from "@/api/admin/editLink";
import type { Link as LinkType } from "@/api/admin/getProfileBySlug";
import { ConfirmDialog } from "@/components/dialog/confirmDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ToggleSwitch } from "@/components/ui/toggleSwitch";
import { mediaUrl } from "@/lib/profileStyle";
import { cn } from "@/lib/utils";

import { EditLinkDialog } from "./editLinkDialog";
import { LinkStyleDialog } from "./linkStyleDialog";

interface LinkRowProps {
  link: LinkType;
  onChanged: () => void;
}

export function LinkRow({ link, onChanged }: LinkRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: link.id });

  const [editing, setEditing] = useState(false);
  const [styling, setStyling] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [togglePending, setTogglePending] = useState(false);

  const icon = mediaUrl(link.icon);
  const isActive = Boolean(link.is_active);

  const handleToggle = async (next: boolean) => {
    // PUT replaces the whole record, so resend everything but the flag.
    const formData = new FormData();
    formData.set("Title", link.Title);
    formData.set("URL", link.URL);
    formData.set("Order", String(link.Order));
    formData.set("IsActive", next ? "true" : "false");

    setTogglePending(true);
    try {
      await handleEditLink(link.id, formData);
      onChanged();
    } catch {
      toast.error("Could not change visibility");
    } finally {
      setTogglePending(false);
    }
  };

  const handleDelete = async () => {
    const success = await HandleDeleteLink(link.id, () => {});
    if (!success) {
      toast.error("Could not delete link");
      throw new Error("delete failed");
    }
    toast.success("Link deleted");
    onChanged();
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={{ transform: CSS.Transform.toString(transform), transition }}
        className={cn(
          "bg-card group flex items-center gap-3 rounded-xl border p-3 shadow-xs transition-shadow",
          "hover:shadow-sm",
          isDragging && "z-10 shadow-lg ring-2 ring-primary/40",
          !isActive && "opacity-60"
        )}
      >
        <button
          ref={setActivatorNodeRef}
          type="button"
          aria-label={`Reorder ${link.Title}`}
          className="text-muted-foreground hover:text-foreground -ml-1 cursor-grab touch-none rounded-md p-1 active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="size-5" />
        </button>

        <div className="bg-muted relative size-10 shrink-0 overflow-hidden rounded-full ring-1 ring-black/5">
          {icon ? (
            <Image
              src={icon}
              alt=""
              fill
              sizes="40px"
              className="object-cover"
              unoptimized
            />
          ) : (
            <Link2 className="text-muted-foreground absolute inset-0 m-auto size-4" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold">
              {link.Title || "Untitled link"}
            </p>
            {!isActive && (
              <Badge variant="secondary" className="shrink-0">
                Hidden
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground truncate text-xs">{link.URL}</p>
        </div>

        <ToggleSwitch
          checked={isActive}
          onCheckedChange={handleToggle}
          disabled={togglePending}
          label={`${isActive ? "Hide" : "Show"} ${link.Title}`}
        />

        {/*
          Visibility stays inline because it is the one control used often
          enough to earn the space; the rest live behind the overflow menu,
          matching how the page cards on the list screen behave.
        */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`More actions for ${link.Title || link.URL}`}
            >
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setEditing(true)}>
              <Pencil className="size-4" />
              Edit link
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setStyling(true)}>
              <Palette className="size-4" />
              Style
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

      <EditLinkDialog
        link={link}
        open={editing}
        onOpenChange={setEditing}
        onSaved={onChanged}
      />
      <LinkStyleDialog
        link={link}
        open={styling}
        onOpenChange={setStyling}
        onSaved={onChanged}
      />
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title="Delete this link?"
        description={
          <>
            <strong>{link.Title || link.URL}</strong> will be removed from your
            page. This cannot be undone.
          </>
        }
        confirmLabel="Delete link"
        onConfirm={handleDelete}
      />
    </>
  );
}
