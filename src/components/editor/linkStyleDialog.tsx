"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { handleEditLinkStyle } from "@/api/admin/editLinkStyle";
import type { Link as LinkType } from "@/api/admin/getProfileBySlug";
import { LinkButton } from "@/components/profile/linkButton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { readableTextOn } from "@/lib/profileStyle";

import { ColorField } from "./colorField";

/** Ready-made button looks, so styling one link is a single click. */
const BUTTON_PRESETS = [
  { name: "Paper", background: "#ffffff", text: "#111827" },
  { name: "Ink", background: "#111827", text: "#ffffff" },
  { name: "Violet", background: "#7c3aed", text: "#ffffff" },
  { name: "Mint", background: "#d1fae5", text: "#065f46" },
  { name: "Sunset", background: "#fb923c", text: "#3b1206" },
  { name: "Blush", background: "#fce7f3", text: "#9d174d" },
];

interface LinkStyleDialogProps {
  link: LinkType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
}

export function LinkStyleDialog({
  link,
  open,
  onOpenChange,
  onSaved,
}: LinkStyleDialogProps) {
  const [background, setBackground] = useState(
    link.linkStyle.background_color || ""
  );
  const [text, setText] = useState(link.linkStyle.text_color || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setBackground(link.linkStyle.background_color || "");
    setText(link.linkStyle.text_color || "");
  }, [open, link]);

  const handleSave = async () => {
    setSaving(true);
    const success = await handleEditLinkStyle(
      link.id,
      background,
      text,
      link.linkStyle.font || ""
    );
    setSaving(false);

    if (!success) {
      toast.error("Could not update link style");
      return;
    }

    toast.success("Link style updated");
    onOpenChange(false);
    onSaved();
  };

  const previewLink: LinkType = {
    ...link,
    linkStyle: {
      ...link.linkStyle,
      background_color: background,
      text_color: text,
    },
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Style this link</DialogTitle>
          <DialogDescription>
            Pick a preset or fine-tune the colours yourself.
          </DialogDescription>
        </DialogHeader>

        <div className="bg-muted/60 mt-2 rounded-xl border p-4">
          <LinkButton link={previewLink} interactive={false} />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {BUTTON_PRESETS.map((preset) => {
            const selected =
              background.toLowerCase() === preset.background &&
              text.toLowerCase() === preset.text;

            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  setBackground(preset.background);
                  setText(preset.text);
                }}
                aria-pressed={selected}
                className={`flex h-11 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold shadow-sm ring-1 transition-transform hover:scale-[1.03] ${
                  selected ? "ring-primary ring-2" : "ring-black/10"
                }`}
                style={{
                  backgroundColor: preset.background,
                  color: preset.text,
                }}
              >
                {preset.name}
              </button>
            );
          })}
        </div>

        <Separator />

        <div className="flex flex-col gap-3">
          <ColorField
            label="Button colour"
            value={background}
            onChange={(next) => {
              setBackground(next);
              // Keep the label legible when only the fill was changed.
              if (next && !text) setText(readableTextOn(next));
            }}
          />
          <ColorField label="Text colour" value={text} onChange={setText} />
        </div>

        <DialogFooter className="mt-2 gap-2 sm:gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? <span className="loader" /> : "Save style"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
