"use client";

import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Link2, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import type { Link as LinkType } from "@/api/admin/getProfileBySlug";
import { reorderLinks } from "@/api/admin/reorderLinks";
import { Button } from "@/components/ui/button";
import { sortLinks } from "@/lib/profileStyle";

import { LinkRow } from "./linkRow";

interface LinkListEditorProps {
  links: LinkType[];
  onChanged: () => void;
  onAddLink: () => void;
}

export function LinkListEditor({
  links,
  onChanged,
  onAddLink,
}: LinkListEditorProps) {
  // Local copy so a drag lands instantly instead of waiting on the network.
  const [ordered, setOrdered] = useState(() => sortLinks(links));

  useEffect(() => setOrdered(sortLinks(links)), [links]);

  const sensors = useSensors(
    // A small distance threshold keeps taps on the row buttons from starting a drag.
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const from = ordered.findIndex((link) => link.id === active.id);
    const to = ordered.findIndex((link) => link.id === over.id);
    if (from === -1 || to === -1) return;

    const previous = ordered;
    const next = arrayMove(ordered, from, to);
    setOrdered(next);

    try {
      await reorderLinks(
        links,
        next.map((link) => link.id)
      );
      onChanged();
    } catch {
      setOrdered(previous);
      toast.error("Could not save the new order");
    }
  };

  if (ordered.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed px-6 py-12 text-center">
        <div className="bg-accent text-accent-foreground flex size-12 items-center justify-center rounded-full">
          <Link2 className="size-5" />
        </div>
        <p className="mt-4 font-semibold">No links yet</p>
        <p className="text-muted-foreground mt-1 max-w-xs text-sm">
          Add your first link and it will appear on your page straight away.
        </p>
        <Button className="mt-5" onClick={onAddLink}>
          <Plus className="size-4" />
          Add your first link
        </Button>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis]}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={ordered.map((link) => link.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-2">
          {ordered.map((link) => (
            <LinkRow key={link.id} link={link} onChanged={onChanged} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
