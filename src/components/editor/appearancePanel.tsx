"use client";

import { ImageIcon, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import type { ProfileStyle } from "@/api/admin/getProfileBySlug";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DEFAULT_GRADIENT,
  GRADIENT_DIRECTIONS,
  GRADIENT_PRESETS,
  GradientType,
  buildGradient,
  parseGradient,
} from "@/lib/gradient";
import { type BackgroundKind, backgroundKind, mediaUrl } from "@/lib/profileStyle";

import { ColorField } from "./colorField";

const SOLID_PRESETS = [
  "#ffffff",
  "#f8fafc",
  "#fef3c7",
  "#dcfce7",
  "#e0f2fe",
  "#ede9fe",
  "#fce7f3",
  "#111827",
];

interface AppearancePanelProps {
  style: ProfileStyle;
  onStyleChange: (patch: Partial<ProfileStyle>) => void;
  backgroundPreview: string | null;
  onBackgroundFile: (file: File | null) => void;
}

export function AppearancePanel({
  style,
  onStyleChange,
  backgroundPreview,
  onBackgroundFile,
}: AppearancePanelProps) {
  /*
    The selected tab cannot be derived from the style alone. Choosing "Photo"
    clears the colour and gradient but has no image yet, and backgroundKind()
    reads that empty state as "color" — which snapped the tab straight back and
    made the photo option impossible to reach. So the tab is local state, and
    only re-syncs when the style actually carries a background.
  */
  const derivedKind = backgroundKind(style);
  const hasBackground = Boolean(
    style.backgroundImage || style.backgroundGradient || style.backgroundColor
  );
  const [kind, setKind] = useState<BackgroundKind>(derivedKind);

  useEffect(() => {
    if (hasBackground) setKind(derivedKind);
  }, [hasBackground, derivedKind]);

  const [gradient, setGradient] = useState(() =>
    parseGradient(style.backgroundGradient)
  );

  // Adopt whatever gradient is stored whenever the saved value changes.
  useEffect(() => {
    if (style.backgroundGradient) {
      setGradient(parseGradient(style.backgroundGradient));
    }
  }, [style.backgroundGradient]);

  const applyGradient = (next: typeof gradient) => {
    setGradient(next);
    onStyleChange({
      backgroundGradient: buildGradient(next),
      backgroundColor: "",
      backgroundImage: "",
    });
  };

  const handleModeChange = (value: string) => {
    const mode = value as BackgroundKind;
    setKind(mode);

    if (mode === "color") {
      onBackgroundFile(null);
      onStyleChange({
        backgroundColor: style.backgroundColor || "#ffffff",
        backgroundGradient: "",
        backgroundImage: "",
      });
    } else if (mode === "gradient") {
      onBackgroundFile(null);
      const next = style.backgroundGradient
        ? parseGradient(style.backgroundGradient)
        : DEFAULT_GRADIENT;
      applyGradient(next);
    } else {
      onStyleChange({ backgroundColor: "", backgroundGradient: "" });
    }
  };

  const currentImage = backgroundPreview ?? mediaUrl(style.backgroundImage);

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h3 className="text-sm font-semibold">Background</h3>
        <p className="text-muted-foreground mt-0.5 text-xs">
          Pick one: a flat colour, a gradient, or your own photo.
        </p>

        <Tabs value={kind} onValueChange={handleModeChange} className="mt-3">
          <TabsList className="w-full">
            <TabsTrigger value="color" className="flex-1 cursor-pointer">
              Colour
            </TabsTrigger>
            <TabsTrigger value="gradient" className="flex-1 cursor-pointer">
              Gradient
            </TabsTrigger>
            <TabsTrigger value="image" className="flex-1 cursor-pointer">
              Photo
            </TabsTrigger>
          </TabsList>

          <TabsContent value="color" className="mt-4 flex flex-col gap-3">
            <ColorField
              label="Page colour"
              value={style.backgroundColor || "#ffffff"}
              allowEmpty={false}
              onChange={(next) =>
                onStyleChange({
                  backgroundColor: next,
                  backgroundGradient: "",
                  backgroundImage: "",
                })
              }
            />
            <div className="grid grid-cols-8 gap-1.5">
              {SOLID_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  aria-label={preset}
                  onClick={() =>
                    onStyleChange({
                      backgroundColor: preset,
                      backgroundGradient: "",
                      backgroundImage: "",
                    })
                  }
                  className={`h-8 cursor-pointer rounded-md ring-1 transition-transform hover:scale-105 ${
                    style.backgroundColor?.toLowerCase() === preset
                      ? "ring-primary ring-2"
                      : "ring-black/10"
                  }`}
                  style={{ backgroundColor: preset }}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="gradient" className="mt-4 flex flex-col gap-3">
            <div
              className="h-16 rounded-xl ring-1 ring-black/10"
              style={{ backgroundImage: buildGradient(gradient) }}
            />

            <div className="grid grid-cols-6 gap-1.5">
              {GRADIENT_PRESETS.map((preset) => (
                <button
                  key={buildGradient(preset)}
                  type="button"
                  aria-label={`Gradient ${preset.from} to ${preset.to}`}
                  onClick={() => applyGradient(preset)}
                  className="h-9 cursor-pointer rounded-md ring-1 ring-black/10 transition-transform hover:scale-105"
                  style={{ backgroundImage: buildGradient(preset) }}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label className="text-xs">Type</Label>
                <Select
                  value={gradient.type}
                  onValueChange={(value) =>
                    applyGradient({ ...gradient, type: value as GradientType })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="linear">Linear</SelectItem>
                    <SelectItem value="radial">Radial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {gradient.type === "linear" && (
                <div className="grid gap-1.5">
                  <Label className="text-xs">Direction</Label>
                  <Select
                    value={gradient.direction}
                    onValueChange={(value) =>
                      applyGradient({ ...gradient, direction: value })
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GRADIENT_DIRECTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <ColorField
              label="From"
              value={gradient.from}
              allowEmpty={false}
              onChange={(next) => applyGradient({ ...gradient, from: next })}
            />
            <ColorField
              label="To"
              value={gradient.to}
              allowEmpty={false}
              onChange={(next) => applyGradient({ ...gradient, to: next })}
            />
          </TabsContent>

          <TabsContent value="image" className="mt-4 flex flex-col gap-3">
            <div className="bg-muted relative h-40 overflow-hidden rounded-xl border">
              {currentImage ? (
                <Image
                  src={currentImage}
                  alt="Background preview"
                  fill
                  sizes="400px"
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <div className="text-muted-foreground absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm">
                  <ImageIcon className="size-6" />
                  No photo yet
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Label
                htmlFor="background-file"
                className="border-input hover:bg-accent flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors"
              >
                <Upload className="size-4" />
                {currentImage ? "Replace photo" : "Upload photo"}
              </Label>
              <input
                id="background-file"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) onBackgroundFile(file);
                }}
              />
              {backgroundPreview && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Discard uploaded photo"
                  onClick={() => onBackgroundFile(null)}
                >
                  <Trash2 className="size-4" />
                </Button>
              )}
            </div>
            <p className="text-muted-foreground text-xs">
              A dark scrim is added over photos so your text stays readable.
            </p>
          </TabsContent>
        </Tabs>
      </section>

      <Separator />

      <section className="flex flex-col gap-3">
        <div>
          <h3 className="text-sm font-semibold">Text</h3>
          <p className="text-muted-foreground mt-0.5 text-xs">
            Leave a background empty for plain text with no pill behind it.
          </p>
        </div>

        <ColorField
          label="Handle"
          description="The @your-name line"
          value={style.slugColor}
          onChange={(next) => onStyleChange({ slugColor: next })}
        />
        <ColorField
          label="Handle background"
          value={style.slugBackgroundColor}
          onChange={(next) => onStyleChange({ slugBackgroundColor: next })}
        />

        <Separator className="my-1" />

        <ColorField
          label="Title"
          value={style.titleColor}
          onChange={(next) => onStyleChange({ titleColor: next })}
        />
        <ColorField
          label="Title background"
          value={style.titleBackgroundColor}
          onChange={(next) => onStyleChange({ titleBackgroundColor: next })}
        />

        <Separator className="my-1" />

        <ColorField
          label="Bio"
          value={style.bioColor}
          onChange={(next) => onStyleChange({ bioColor: next })}
        />
        <ColorField
          label="Bio background"
          value={style.bioBackgroundColor}
          onChange={(next) => onStyleChange({ bioBackgroundColor: next })}
        />
      </section>
    </div>
  );
}
