"use client";

import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Plus,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { handleEditProfile } from "@/api/admin/editProfile";
import { handleEditProfileBackground } from "@/api/admin/editProfileBackground";
import { handleEditProfileImage } from "@/api/admin/editProfileImage";
import { handleEditProfileStyle } from "@/api/admin/editProfileStyle";
import {
  Profile,
  ProfileStyle,
  fetchProfileBySlug,
} from "@/api/admin/getProfileBySlug";
import { PhonePreview } from "@/components/profile/phonePreview";
import { ProfileRenderer } from "@/components/profile/profileRenderer";
import { ShareDialog } from "@/components/profile/shareDialog";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/emptyState";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SkeletonProfileEditor } from "@/components/loading/skeletonLoading";
import { displayProfileUrl, publicProfileUrl } from "@/lib/publicUrl";

import { AppearancePanel } from "./appearancePanel";
import { SaveStatus } from "./saveStatus";
import { CreateLinkDialog } from "./createLinkDialog";
import { LinkListEditor } from "./linkListEditor";
import { ProfileFieldsPanel } from "./profileFieldsPanel";

interface Draft {
  title: string;
  bio: string;
  style: ProfileStyle;
}

const toDraft = (profile: Profile): Draft => ({
  title: profile.title,
  bio: profile.bio,
  style: { ...profile.style },
});

export function ProfileEditor({ slug }: { slug: string }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  type SaveStatus = "idle" | "saving" | "saved" | "error";
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  // Refs so the debounced save always reads the latest values without being
  // torn down and rescheduled on every keystroke.
  const savingRef = useRef(false);
  const queuedRef = useRef(false);
  const draftRef = useRef<Draft | null>(null);
  const profileRef = useRef<Profile | null>(null);
  const avatarFileRef = useRef<File | null>(null);
  const backgroundFileRef = useRef<File | null>(null);
  /** Fingerprint of the edit that failed, so a dead server is not retried in a loop. */
  const failedAtRef = useRef<string | null>(null);

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [backgroundFile, setBackgroundFile] = useState<File | null>(null);
  const [backgroundPreview, setBackgroundPreview] = useState<string | null>(
    null
  );

  const [addingLink, setAddingLink] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Object URLs are revoked on unmount only, so previews stay valid while editing.
  const objectUrls = useRef<string[]>([]);
  useEffect(
    () => () => objectUrls.current.forEach((url) => URL.revokeObjectURL(url)),
    []
  );

  const load = useCallback(
    async (options?: { keepDraft?: boolean }) => {
      try {
        const data = await fetchProfileBySlug(slug);
        setProfile(data);
        if (!options?.keepDraft) setDraft(toDraft(data));
        setNotFound(false);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    },
    [slug]
  );

  useEffect(() => {
    load();
  }, [load]);

  /**
   * Writes whatever currently differs from the server copy.
   *
   * Runs behind a single in-flight guard: edits made while a write is in the
   * air set `queued` instead of starting a second, racing request. That keeps
   * the ordering below intact, which matters because the background upload
   * clears style columns server-side and so has to land after the style write.
   */
  const save = useCallback(async () => {
    const current = draftRef.current;
    const base = profileRef.current;
    if (!current || !base) return;

    if (savingRef.current) {
      queuedRef.current = true;
      return;
    }
    savingRef.current = true;
    setStatus("saving");

    const snapshot = { ...current, style: { ...current.style } };
    const avatar = avatarFileRef.current;
    const background = backgroundFileRef.current;

    try {
      const okProfile = await handleEditProfile(
        base.slug,
        snapshot.title,
        snapshot.bio,
        base.avatar,
        base.theme
      );
      if (!okProfile) throw new Error("Could not save your profile details");

      // This endpoint replaces every style column, so the current background
      // values have to ride along or they'd be wiped.
      const okStyle = await handleEditProfileStyle(
        base.id,
        snapshot.style.backgroundColor,
        snapshot.style.titleColor,
        snapshot.style.bioColor,
        snapshot.style.font,
        snapshot.style.backgroundImage,
        snapshot.style.slugColor,
        snapshot.style.slugBackgroundColor,
        snapshot.style.titleBackgroundColor,
        snapshot.style.bioBackgroundColor,
        snapshot.style.backgroundGradient
      );
      if (!okStyle) throw new Error("Could not save your appearance");

      if (avatar) {
        const formData = new FormData();
        formData.append("avatar", avatar);
        const ok = await handleEditProfileImage(base.slug, formData);
        if (!ok) throw new Error("Could not upload your profile picture");
        setAvatarFile((f) => (f === avatar ? null : f));
      }

      if (background) {
        const formData = new FormData();
        formData.append("background_image", background);
        const ok = await handleEditProfileBackground(base.id, formData);
        if (!ok) throw new Error("Could not upload your background");
        setBackgroundFile((f) => (f === background ? null : f));
      }

      // Advance the baseline to exactly what was written, so anything typed
      // during the request still reads as unsaved and schedules another pass.
      setProfile((p) =>
        p
          ? {
              ...p,
              title: snapshot.title,
              bio: snapshot.bio,
              style: snapshot.style,
            }
          : p
      );

      if (avatar || background) {
        const fresh = await fetchProfileBySlug(base.slug);
        setProfile(fresh);
        // Uploading a background clears the colour and gradient columns
        // server-side. The draft has to adopt that, or the next autosave
        // would write the old colours back and undo the upload — on repeat.
        setDraft((d) => (d ? { ...d, style: { ...fresh.style } } : d));
        setAvatarPreview(null);
        setBackgroundPreview(null);
      }

      failedAtRef.current = null;
      setStatus("saved");
      setError(null);
    } catch (err) {
      // The server keeps whatever landed before the failure, so refetch rather
      // than leaving the screen showing state that was never written.
      failedAtRef.current = JSON.stringify(snapshot);
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong saving"
      );
      await load({ keepDraft: true });
    } finally {
      savingRef.current = false;
      if (queuedRef.current) {
        queuedRef.current = false;
        void save();
      }
    }
  }, [load]);

  const dirty = useMemo(() => {
    if (!profile || !draft) return false;
    return (
      draft.title !== profile.title ||
      draft.bio !== profile.bio ||
      JSON.stringify(draft.style) !== JSON.stringify(profile.style) ||
      avatarFile !== null ||
      backgroundFile !== null
    );
  }, [profile, draft, avatarFile, backgroundFile]);

  useEffect(() => {
    draftRef.current = draft;
    profileRef.current = profile;
    avatarFileRef.current = avatarFile;
    backgroundFileRef.current = backgroundFile;
  }, [draft, profile, avatarFile, backgroundFile]);

  // Autosave. Typing restarts the timer; picking an image writes immediately,
  // since that is a deliberate one-off action rather than a stream of edits.
  useEffect(() => {
    if (!dirty) return;
    // Do not re-send an edit that just failed; wait for a change or a retry.
    if (draft && failedAtRef.current === JSON.stringify(draft)) return;

    const immediate = avatarFile !== null || backgroundFile !== null;
    if (immediate) {
      void save();
      return;
    }

    const timer = setTimeout(() => void save(), 800);
    return () => clearTimeout(timer);
  }, [dirty, draft, avatarFile, backgroundFile, save]);

  // A write may still be in flight or queued when the tab closes.
  useEffect(() => {
    if (!dirty && status !== "saving") return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, status]);

  const previewProfile: Profile | null = useMemo(() => {
    if (!profile || !draft) return null;
    return {
      ...profile,
      title: draft.title,
      bio: draft.bio,
      avatar: avatarPreview ?? profile.avatar,
      style: backgroundPreview
        ? { ...draft.style, backgroundImage: backgroundPreview }
        : draft.style,
    };
  }, [profile, draft, avatarPreview, backgroundPreview]);

  const patchStyle = (patch: Partial<ProfileStyle>) =>
    setDraft((current) =>
      current ? { ...current, style: { ...current.style, ...patch } } : current
    );

  const trackObjectUrl = (file: File) => {
    const url = URL.createObjectURL(file);
    objectUrls.current.push(url);
    return url;
  };


  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicProfileUrl(slug));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy the link");
    }
  };

  if (loading) return <SkeletonProfileEditor />;

  if (notFound || !profile || !draft || !previewProfile) {
    return (
      <EmptyState
        title="Profile not found"
        description={
          <>
            <span className="font-mono">@{slug}</span> does not exist or is not
            yours.
          </>
        }
        action={
          <Button variant="outline" asChild>
            <Link href="/dashboard/profile">
              <ArrowLeft className="size-4" />
              Back to profiles
            </Link>
          </Button>
        }
      />
    );
  }

  const activeCount = profile.links.filter((link) => link.is_active).length;

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="bg-background/80 sticky top-0 z-30 -mx-4 flex flex-wrap items-center gap-3 border-b px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <Button variant="ghost" size="icon" aria-label="Back to profiles" asChild>
          <Link href="/dashboard/profile">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-base font-bold">@{profile.slug}</h1>
            <SaveStatus
              status={status}
              dirty={dirty}
              error={error}
              onRetry={() => {
                failedAtRef.current = null;
                void save();
              }}
            />
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="text-muted-foreground hover:text-foreground group flex cursor-pointer items-center gap-1.5 text-xs"
          >
            <span className="truncate font-mono">
              {displayProfileUrl(profile.slug)}
            </span>
            {copied ? (
              <Check className="text-success size-3 shrink-0" />
            ) : (
              <Copy className="size-3 shrink-0 opacity-60" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label="Open preview"
            onClick={() => setPreviewOpen(true)}
          >
            <Eye className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Share page"
            onClick={() => setSharing(true)}
          >
            <Share2 className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Open public page"
            asChild
          >
            <a href={`/${profile.slug}`} target="_blank" rel="noreferrer">
              <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px]">
        <Tabs defaultValue="content">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="content" className="flex-1 cursor-pointer sm:flex-none sm:px-6">
              Content
            </TabsTrigger>
            <TabsTrigger
              value="appearance"
              className="flex-1 cursor-pointer sm:flex-none sm:px-6"
            >
              Appearance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="mt-5 flex flex-col gap-5">
            <section className="bg-card rounded-xl border p-5 shadow-xs">
              <h2 className="text-sm font-semibold">Profile</h2>
              <p className="text-muted-foreground mt-0.5 mb-4 text-xs">
                How you introduce yourself at the top of the page.
              </p>
              <ProfileFieldsPanel
                title={draft.title}
                bio={draft.bio}
                avatar={profile.avatar}
                avatarPreview={avatarPreview}
                onTitleChange={(title) =>
                  setDraft((current) => (current ? { ...current, title } : current))
                }
                onBioChange={(bio) =>
                  setDraft((current) => (current ? { ...current, bio } : current))
                }
                onAvatarFile={(file) => {
                  setAvatarFile(file);
                  setAvatarPreview(trackObjectUrl(file));
                }}
              />
            </section>

            <section className="bg-card rounded-xl border p-5 shadow-xs">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold">
                    Links
                    <span className="text-muted-foreground ml-2 font-normal">
                      {activeCount} of {profile.links.length} visible
                    </span>
                  </h2>
                  <p className="text-muted-foreground mt-0.5 text-xs">
                    Drag the handle to reorder.
                  </p>
                </div>
                <Button size="sm" onClick={() => setAddingLink(true)}>
                  <Plus className="size-4" />
                  Add link
                </Button>
              </div>

              <LinkListEditor
                links={profile.links}
                onChanged={() => load({ keepDraft: true })}
                onAddLink={() => setAddingLink(true)}
              />
            </section>
          </TabsContent>

          <TabsContent value="appearance" className="mt-5">
            <section className="bg-card rounded-xl border p-5 shadow-xs">
              <AppearancePanel
                style={draft.style}
                onStyleChange={patchStyle}
                backgroundPreview={backgroundPreview}
                onBackgroundFile={(file) => {
                  setBackgroundFile(file);
                  setBackgroundPreview(file ? trackObjectUrl(file) : null);
                }}
              />
            </section>
          </TabsContent>
        </Tabs>

        {/* Live preview — always in view on large screens. */}
        <aside className="sticky top-24 hidden lg:block">
          <div className="mb-3">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Live preview
            </p>
          </div>
          <PhonePreview>
            <ProfileRenderer
              profile={previewProfile}
              density="compact"
              interactive={false}
            />
          </PhonePreview>
        </aside>
      </div>

      {/* Preview for narrow screens */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-[360px] p-4">
          <DialogHeader>
            <DialogTitle className="text-sm">Live preview</DialogTitle>
          </DialogHeader>
          <PhonePreview className="scale-95" >
            <ProfileRenderer
              profile={previewProfile}
              density="compact"
              interactive={false}
            />
          </PhonePreview>
        </DialogContent>
      </Dialog>

      <CreateLinkDialog
        profile={profile}
        open={addingLink}
        onOpenChange={setAddingLink}
        onCreated={() => load({ keepDraft: true })}
      />
      <ShareDialog
        slug={profile.slug}
        open={sharing}
        onOpenChange={setSharing}
      />
    </div>
  );
}
