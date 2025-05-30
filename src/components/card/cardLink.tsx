"use client";

import { HandleCreateLinkClick } from "@/api/admin/addLinkClick";
import { HandleDeleteLink } from "@/api/admin/deleteLink";
import { handleEditLink } from "@/api/admin/editLink";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface LinkData {
  id: number;
  URL: string;
  Title: string;
  icon: string;
  is_active: number;
  Order: number;
}

interface LinkCardProps {
  link: LinkData;
  setShouldRefetch?: React.Dispatch<React.SetStateAction<boolean>>;
  showActions?: boolean;
  isPublic?: boolean;
  profileId?: number;
}

export const LinkCard: React.FC<LinkCardProps> = ({
  link,
  setShouldRefetch,
  showActions = true,
  isPublic = false,
  profileId,
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  // const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);

  const handleDelete = async (id: number) => {
    const result = await HandleDeleteLink(id, () => {});

    if (!result) {
      toast.error(`Failed deleting link!`, {
        position: `top-right`,
      });
      return;
    }
    closeRef.current?.click();
    if (setShouldRefetch) {
      setShouldRefetch((prev) => !prev);
    }
    toast.success(`Success deleting link!`, {
      position: `top-right`,
    });
  };

  const handleUpdate = async (
    e: React.FormEvent<HTMLFormElement>,
    id: number
  ) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const isActive = form.querySelector<HTMLInputElement>(
      'input[name="IsActive"]'
    )?.checked;
    formData.set("IsActive", isActive ? "true" : "false");

    try {
      const result = await handleEditLink(id, formData);
      if (result) {
        closeRef.current?.click();
        if (setShouldRefetch) {
          setShouldRefetch((prev) => !prev);
        }
        toast.success(`Success updating link!`, {
          position: `top-right`,
        });
      }
    } catch (error) {
      toast.error(`Error updating link: ${error}`, {
        position: `top-right`,
      });
    }
  };

  const handleLinkClick = async() =>{
    if (link?.id && profileId && isPublic) {
      HandleCreateLinkClick(profileId, link.id);
    }
  }

  return (
    <div
      key={link.id}
      className="w-full flex items-center justify-center mt-2 relative"
    >
      <Button
        asChild
        className="w-full h-16 shadow-md text-base rounded-3xl"
        variant="outline"
        onClick={handleLinkClick}
      >
        <Link href={link.URL} target="_blank" rel="noopener noreferrer">
          {link.icon && (
            <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
              <Image
                src={`${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${link.icon}`}
                alt="Icon"
                width={40}
                height={40}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          )}
          {link.Title}
        </Link>
      </Button>

      {showActions !== false && (
        <div className="absolute right-5 flex gap-2">
          {/* Edit Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="h-12 w-12 rounded-full px-4 gap-2 cursor-pointer"
              >
                <Pencil size={18} />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <form
                onSubmit={(e) => handleUpdate(e, link.id)}
                className="space-y-4 mt-4"
              >
                <DialogHeader>
                  <DialogTitle>Edit Link</DialogTitle>
                </DialogHeader>

                <div className="flex flex-col gap-4 mt-10">
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="order">Order</Label>
                    <Input
                      type="number"
                      id="order"
                      name="Order"
                      defaultValue={link.Order}
                    />
                  </div>

                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      type="text"
                      id="title"
                      name="Title"
                      defaultValue={link.Title}
                    />
                  </div>

                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="url">URL</Label>
                    <Input
                      type="url"
                      id="url"
                      name="URL"
                      defaultValue={link.URL}
                    />
                  </div>

                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="icon">Icon Image</Label>
                    {link.icon && (
                      <div className="flex justify-start gap-2 py-4 items-center">
                        <div className="w-[100px] h-[100px] rounded-full overflow-hidden mx-auto">
                          <Image
                            src={
                              previewAvatar
                                ? previewAvatar
                                : `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${link.icon}`
                            }
                            alt="Current Icon"
                            width={100}
                            height={100}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    )}
                    <Input
                      type="file"
                      accept="image/*"
                      name="Icon"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const previewUrl = URL.createObjectURL(file);
                          setPreviewAvatar(previewUrl);
                          // setSelectedFile(file);
                        }
                      }}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="is_active"
                      name="IsActive"
                      defaultChecked={Boolean(link.is_active) === true}
                    />
                    <Label htmlFor="is_active">Active</Label>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <DialogPrimitive.Close
                    ref={closeRef}
                    className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </DialogPrimitive.Close>
                  <Button variant="destructive" type="submit">
                    Save
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* Delete Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="destructive"
                className="h-12 w-12 rounded-full px-4 gap-2 cursor-pointer"
              >
                <Trash2 size={18} />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Are you sure you want to delete?</DialogTitle>
              </DialogHeader>
              <div className="text-sm text-gray-500">
                This action cannot be undone. This will permanently delete{" "}
                <strong>{link.Title}</strong> link.
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <DialogPrimitive.Close
                  ref={closeRef}
                  className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </DialogPrimitive.Close>
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(link.id)}
                >
                  Yes, delete
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
};
