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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  const [saving, setSaving] = useState(false);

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

  // Warn before losing unsaved edits on a reload or tab close.
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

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

  const handleSave = async () => {
    if (!profile || !draft) return;

    setSaving(true);
    try {
      const okProfile = await handleEditProfile(
        profile.slug,
        draft.title,
        draft.bio,
        profile.avatar,
        profile.theme
      );
      if (!okProfile) throw new Error("Failed to save profile details");

      // This endpoint replaces every style column, so the current background
      // values have to ride along or they'd be wiped.
      const okStyle = await handleEditProfileStyle(
        profile.id,
        draft.style.backgroundColor,
        draft.style.titleColor,
        draft.style.bioColor,
        draft.style.font,
        draft.style.backgroundImage,
        draft.style.slugColor,
        draft.style.slugBackgroundColor,
        draft.style.titleBackgroundColor,
        draft.style.bioBackgroundColor,
        draft.style.backgroundGradient
      );
      if (!okStyle) throw new Error("Failed to save appearance");

      if (avatarFile) {
        const formData = new FormData();
        formData.append("avatar", avatarFile);
        const ok = await handleEditProfileImage(profile.slug, formData);
        if (!ok) throw new Error("Failed to upload profile picture");
      }

      // Runs last: uploading a background clears the colour and gradient
      // columns server-side, so it must win over the style write above.
      if (backgroundFile) {
        const formData = new FormData();
        formData.append("background_image", backgroundFile);
        const ok = await handleEditProfileBackground(profile.id, formData);
        if (!ok) throw new Error("Failed to upload background");
      }

      setAvatarFile(null);
      setAvatarPreview(null);
      setBackgroundFile(null);
      setBackgroundPreview(null);
      await load();
      toast.success("Page saved");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong saving"
      );
    } finally {
      setSaving(false);
    }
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
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-20 text-center">
        <p className="text-lg font-semibold">Profile not found</p>
        <p className="text-muted-foreground mt-1 text-sm">
          <span className="font-mono">@{slug}</span> does not exist or is not
          yours.
        </p>
        <Button variant="outline" className="mt-6" asChild>
          <Link href="/dashboard/profile">
            <ArrowLeft className="size-4" />
            Back to profiles
          </Link>
        </Button>
      </div>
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
            {dirty && (
              <Badge variant="warning" className="shrink-0">
                Unsaved
              </Badge>
            )}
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
          <Button onClick={handleSave} disabled={!dirty || saving}>
            {saving ? <span className="loader" /> : "Save"}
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
                    Drag the handle to reorder. Order saves automatically.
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
          <div className="mb-3 flex items-center justify-between">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
              Live preview
            </p>
            {dirty && (
              <span className="text-muted-foreground text-xs">not saved yet</span>
            )}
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
