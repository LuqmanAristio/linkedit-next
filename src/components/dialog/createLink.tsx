"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Profile } from "@/api/admin/getProfileBySlug";
import { HandleCreateLink } from "@/api/admin/createLink";

interface CreateLinkDialogProps {
  profile: Profile;
  onSuccess: () => void;
}

export default function CreateLinkDialog({
  profile,
  onSuccess,
}: CreateLinkDialogProps) {
  const [newLink, setNewLink] = useState({
    Title: "",
    URL: "",
    Icon: null as File | null,
  });

  const [urlError, setUrlError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState(true);
  const [open, setOpen] = useState(false);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewLink({ ...newLink, URL: value });

    try {
      new URL(value);
      setUrlError(null);
    } catch {
      setUrlError("Please enter a valid URL (e.g., https://example.com)");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewLink({ ...newLink, Icon: file });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      new URL(newLink.URL);
    } catch {
      setUrlError("Please enter a valid URL before submitting.");
      return;
    }

    setLoading(true);

    const success = await HandleCreateLink(
      {
        Title: newLink.Title,
        URL: newLink.URL,
        ProfileID: profile.id,
        Icon: newLink.Icon,
      },
      setLoading
    );

    if (success) {
      setOpen(false);
      onSuccess();
    } else {
      setAvailable(false);
    }

    setLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="mt-6 mx-auto w-fit">
          + Add New Link
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Link</DialogTitle>
          <DialogDescription>
            Fill out the form to add a new link to the profile.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Title"
            value={newLink.Title}
            onChange={(e) => setNewLink({ ...newLink, Title: e.target.value })}
            required
          />
          <Input
            placeholder="URL"
            value={newLink.URL}
            onChange={handleUrlChange}
            required
            className={urlError ? "border-red-500" : ""}
          />
          {urlError && <p className="text-red-500 text-sm">{urlError}</p>}
          <Input type="file" accept="image/*" onChange={handleFileChange} />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Adding..." : "Add Link"}
          </Button>
          {!available && (
            <p className="text-red-500 text-sm">
              Failed to add link. Please try again.
            </p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
