"use client";

import { Camera } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ProfileAvatar } from "@/components/profile/profileAvatar";

const TITLE_LIMIT = 60;
const BIO_LIMIT = 180;

interface ProfileFieldsPanelProps {
  title: string;
  bio: string;
  avatar: string;
  avatarPreview: string | null;
  onTitleChange: (value: string) => void;
  onBioChange: (value: string) => void;
  onAvatarFile: (file: File) => void;
}

export function ProfileFieldsPanel({
  title,
  bio,
  avatar,
  avatarPreview,
  onTitleChange,
  onBioChange,
  onAvatarFile,
}: ProfileFieldsPanelProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Label
          htmlFor="avatar-file"
          className="group ring-border relative cursor-pointer rounded-full ring-2"
        >
          <ProfileAvatar
            src={avatarPreview ?? avatar}
            name={title}
            sizes="80px"
            className="size-20"
          />
          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100">
            <Camera className="size-5" />
          </span>
        </Label>
        <input
          id="avatar-file"
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onAvatarFile(file);
          }}
        />
        <div>
          <p className="text-sm font-medium">Profile picture</p>
          <p className="text-muted-foreground text-xs">
            {avatar || avatarPreview
              ? "Click the photo to replace it."
              : "Click to upload. Until then your initials are shown."}
          </p>
        </div>
      </div>

      <div className="grid gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="profile-title">Display name</Label>
          <span className="text-muted-foreground text-xs">
            {title.length}/{TITLE_LIMIT}
          </span>
        </div>
        <Input
          id="profile-title"
          value={title}
          maxLength={TITLE_LIMIT}
          placeholder="Your name or brand"
          onChange={(event) => onTitleChange(event.target.value)}
        />
      </div>

      <div className="grid gap-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="profile-bio">Bio</Label>
          <span className="text-muted-foreground text-xs">
            {bio.length}/{BIO_LIMIT}
          </span>
        </div>
        <Textarea
          id="profile-bio"
          value={bio}
          maxLength={BIO_LIMIT}
          rows={3}
          placeholder="One or two lines about what you do."
          onChange={(event) => onBioChange(event.target.value)}
        />
      </div>
    </div>
  );
}
