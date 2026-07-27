"use client";

import { Check, Plus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { HandleCreateProfile } from "@/api/admin/createProfile";
import { slugAvailability } from "@/api/admin/slugAvailability";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSession } from "@/hooks/useSession";
import { displayProfileUrl } from "@/lib/publicUrl";
import { useProfileStore } from "@/stores/profileStores";

const SLUG_PATTERN = /^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])?$/;

type SlugState = "empty" | "invalid" | "checking" | "available" | "taken";

const CreateProfile = () => {
  const [open, setOpen] = useState(false);
  const [slug, setSlug] = useState("");
  const [state, setState] = useState<SlugState>("empty");
  const [creating, setCreating] = useState(false);

  const router = useRouter();
  const { session } = useSession();
  const { fetchAndSetProfiles } = useProfileStore();

  useEffect(() => {
    if (slug === "") {
      setState("empty");
      return;
    }
    if (!SLUG_PATTERN.test(slug)) {
      setState("invalid");
      return;
    }

    setState("checking");
    const timer = setTimeout(() => {
      slugAvailability(slug)
        .then((free) => setState(free === true ? "available" : "taken"))
        .catch(() => setState("taken"));
    }, 400);

    return () => clearTimeout(timer);
  }, [slug]);

  const handleCreate = async () => {
    if (state !== "available") return;

    setCreating(true);
    const success = await HandleCreateProfile(
      slug,
      () => {},
      () => {}
    );

    if (!success) {
      setCreating(false);
      toast.error("Could not create the page");
      return;
    }

    if (session) {
      await fetchAndSetProfiles(session.userId, session.token, true);
    }

    toast.success(`@${slug} is yours`, {
      description: "Taking you to the editor…",
    });
    router.push(`/dashboard/profile/${slug}`);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="size-4" />
          New page
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Pick your handle</DialogTitle>
          <DialogDescription>
            This becomes your public address. Lowercase letters, numbers and
            hyphens.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 grid gap-2">
          <Label htmlFor="new-slug">Handle</Label>
          <div className="border-input focus-within:border-ring focus-within:ring-ring/50 flex h-10 items-center rounded-lg border pl-3 focus-within:ring-[3px]">
            <span className="text-muted-foreground shrink-0 font-mono text-sm">
              {displayProfileUrl("")}
            </span>
            <Input
              id="new-slug"
              value={slug}
              onChange={(event) =>
                setSlug(event.target.value.toLowerCase().replace(/\s+/g, "-"))
              }
              placeholder="your-name"
              autoFocus
              spellCheck={false}
              maxLength={30}
              className="h-auto border-0 pl-0 font-mono shadow-none focus-visible:ring-0"
            />
          </div>

          <p className="min-h-5 text-xs">
            {state === "invalid" && (
              <span className="text-destructive">
                Use 2–30 characters: letters, numbers, hyphens — no leading or
                trailing hyphen.
              </span>
            )}
            {state === "checking" && (
              <span className="text-muted-foreground">Checking…</span>
            )}
            {state === "available" && (
              <span className="text-success inline-flex items-center gap-1">
                <Check className="size-3.5" />
                {displayProfileUrl(slug)} is available
              </span>
            )}
            {state === "taken" && (
              <span className="text-destructive inline-flex items-center gap-1">
                <X className="size-3.5" />
                {displayProfileUrl(slug)} is already taken
              </span>
            )}
          </p>
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={state !== "available" || creating}
          >
            {creating ? <span className="loader" /> : "Create page"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateProfile;
