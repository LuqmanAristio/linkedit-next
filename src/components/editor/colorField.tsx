"use client";

import { Check, Pipette, X } from "lucide-react";
import { useState } from "react";
import { HexColorPicker } from "react-colorful";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/** Curated presets so users land on something decent without fiddling. */
export const COLOR_PRESETS = [
  "#ffffff",
  "#f4f4f5",
  "#111827",
  "#000000",
  "#7c3aed",
  "#4f46e5",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
  "#f5d0fe",
];

const HEX_PATTERN = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

interface ColorFieldProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  /** When true an explicit "no colour" state is offered (transparent). */
  allowEmpty?: boolean;
  description?: string;
  className?: string;
}

export function ColorField({
  label,
  value,
  onChange,
  allowEmpty = true,
  description,
  className,
}: ColorFieldProps) {
  const [draft, setDraft] = useState(value || "");
  const [open, setOpen] = useState(false);

  const isEmpty = !value;

  // Keep the text field in step when the popover is (re)opened.
  const handleOpenChange = (next: boolean) => {
    if (next) setDraft(value || "#7c3aed");
    setOpen(next);
  };

  const commit = (next: string) => {
    setDraft(next);
    if (HEX_PATTERN.test(next)) onChange(next.toLowerCase());
  };

  return (
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <div className="min-w-0">
        <Label className="text-sm font-medium">{label}</Label>
        {description && (
          <p className="text-muted-foreground mt-0.5 text-xs">{description}</p>
        )}
      </div>

      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label={`${label}: ${isEmpty ? "not set" : value}`}
            className={cn(
              "border-input hover:border-ring flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-2 transition-colors",
              "focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none"
            )}
          >
            <span
              className={cn(
                "size-5 rounded-md ring-1 ring-black/10",
                isEmpty && "bg-checkerboard"
              )}
              style={isEmpty ? undefined : { backgroundColor: value }}
            />
            <span className="font-mono text-xs uppercase">
              {isEmpty ? "none" : value}
            </span>
          </button>
        </PopoverTrigger>

        <PopoverContent align="end" className="w-64 p-3">
          <HexColorPicker
            color={draft || "#7c3aed"}
            onChange={commit}
            style={{ width: "100%" }}
          />

          <div className="mt-3 flex items-center gap-2">
            <Pipette className="text-muted-foreground size-4 shrink-0" />
            <Input
              value={draft}
              onChange={(event) => commit(event.target.value)}
              placeholder="#7c3aed"
              spellCheck={false}
              className="h-8 font-mono text-xs uppercase"
            />
          </div>

          <div className="mt-3 grid grid-cols-6 gap-1.5">
            {COLOR_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-label={preset}
                onClick={() => commit(preset)}
                className="relative size-7 cursor-pointer rounded-md ring-1 ring-black/10 transition-transform hover:scale-110"
                style={{ backgroundColor: preset }}
              >
                {value?.toLowerCase() === preset && (
                  <Check
                    className="absolute inset-0 m-auto size-4 text-white mix-blend-difference"
                    strokeWidth={3}
                  />
                )}
              </button>
            ))}
          </div>

          {allowEmpty && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="mt-3 w-full"
              onClick={() => {
                onChange("");
                setDraft("");
                setOpen(false);
              }}
            >
              <X className="size-4" />
              Clear colour
            </Button>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}
