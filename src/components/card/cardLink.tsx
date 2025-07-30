"use client";

import { HandleCreateLinkClick } from "@/api/admin/addLinkClick";
import { HandleDeleteLink } from "@/api/admin/deleteLink";
import { handleEditLink } from "@/api/admin/editLink";
import { handleEditLinkStyle } from "@/api/admin/editLinkStyle";
import { Link as linkType } from "@/api/admin/getProfileBySlug";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@radix-ui/react-popover";
import {
  EllipsisVertical,
  Pencil,
  Trash2,
  WandSparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { toast } from "sonner";

interface LinkCardProps {
  link: linkType;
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
  const [editedColor, setEditedColor] = useState(link.linkStyle.text_color);
  const [editedColorBg, setEditedColorBg] = useState(
    link.linkStyle.background_color
  );
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showColorPickerBg, setShowColorPickerBg] = useState(false);
  // const [disableColor, setDisableColor] = useState(!textColor);
  // const [disableBgColor, setDisableBgColor] = useState(!backgroundColor);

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

  const handleLinkClick = async () => {
    if (link?.id && profileId && isPublic) {
      HandleCreateLinkClick(profileId, link.id);
    }
  };

  const handleStyle = async () => {
    const result = await handleEditLinkStyle(
      link.id,
      editedColorBg,
      editedColor,
      link.linkStyle.font
    );

    if (result) {
      closeRef.current?.click();
      if (setShouldRefetch) {
        setShouldRefetch((prev) => !prev);
      }
      toast.success("Successfully updated link style!", {
        position: "top-right",
      });
    } else {
      toast.error("Failed to update link style", {
        position: "top-right",
      });
    }
  };

  const toggleColorPicker = (type: string) => {
    if (type == "color") {
      setShowColorPicker((prev) => !prev);
    }
    if (type == "bg") {
      setShowColorPickerBg((prev) => !prev);
    }
  };

  return (
    <div
      key={link.id}
      className="w-full flex items-center justify-center mt-2 relative"
    >
      <Button
        asChild
        style={{
          backgroundColor:
            link.linkStyle.background_color != ""
              ? link.linkStyle.background_color
              : "white",
          color:
            link.linkStyle.text_color != ""
              ? link.linkStyle.text_color
              : "black",
        }}
        className="w-full h-16 shadow-md text-base rounded-3xl"
        variant="outline"
        onClick={handleLinkClick}
      >
        <Link href={link.URL} target="_blank" rel="noopener noreferrer">
          <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
            <Image
              src={
                link.icon == null || link.icon == ""
                  ? `/images/profil.jpeg`
                  : `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${link.icon}`
              }
              alt="Icon"
              width={40}
              height={40}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          {link.Title}
        </Link>
      </Button>

      <div className="absolute flex md:hidden right-5">
        <Popover>
          <PopoverTrigger asChild>
            <Button className="has-[>svg]:px-2">
              <EllipsisVertical />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            side="right"
            align="center"
            className="flex mr-2 gap-2 py-2 px-2 rounded-sm bg-black/50"
          >
            {/* Mobile versions of Dialogs */}
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="h-10 w-10 rounded-full px-4 gap-2 cursor-pointer"
                >
                  <WandSparkles size={18} />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Link Style</DialogTitle>
                </DialogHeader>

                <p className="text-sm mt-2 ">
                  You need to <span className="font-bold">save</span> your
                  changes to make it permanently updated
                </p>

                <Input
                  type="text"
                  value={editedColor}
                  onChange={(e) => setEditedColor(e.target.value)}
                  hidden
                />

                <span className="mt-2 text-sm font-bold">Text Color</span>
                <div className="w-full flex gap-1 mt-0 justify-between items-center relative">
                  <div
                    className="w-1/2 h-9 font-bold rounded-lg flex items-center justify-center"
                    style={{
                      color: editedColor || "white",
                      textShadow: "0px 0px 1px rgba(0, 0, 0, 0.5)",
                    }}
                  >
                    Sample Text
                  </div>
                  <Button
                    className="w-1/2 cursor-pointer"
                    onClick={() => toggleColorPicker("color")}
                  >
                    {showColorPicker ? <X /> : "Open Color Picker"}
                  </Button>

                  {showColorPicker && (
                    <div className="absolute z-50 top-10 right-3.5">
                      <HexColorPicker
                        color={editedColor}
                        onChange={setEditedColor}
                      />
                    </div>
                  )}
                </div>

                <span className="mt-2 text-sm font-bold">Background Color</span>
                <div className="w-full flex gap-1 mt-0 justify-between items-center relative">
                  <div
                    className="w-1/2 h-9 font-bold rounded-lg flex items-center justify-center"
                    style={{
                      color: editedColor || "white",
                      backgroundColor: editedColorBg || "white",
                      textShadow: "0px 0px 1px rgba(0, 0, 0, 0.5)",
                    }}
                  >
                    Sample Text
                  </div>
                  <Button
                    className="w-1/2 cursor-pointer"
                    onClick={() => toggleColorPicker("bg")}
                  >
                    {showColorPickerBg ? <X /> : "Open Color Picker"}
                  </Button>

                  {showColorPickerBg && (
                    <div className="absolute z-50 top-10 right-3.5">
                      <HexColorPicker
                        color={editedColorBg}
                        onChange={setEditedColorBg}
                      />
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <DialogPrimitive.Close
                    ref={closeRef}
                    className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </DialogPrimitive.Close>
                  <Button onClick={handleStyle} type="submit">
                    Save
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="h-10 w-10 rounded-full px-4 gap-2 cursor-pointer"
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
                                  : link.icon == null || link.icon == ""
                                    ? `/images/profil.jpeg`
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
                  className="h-10 w-10 rounded-full px-4 gap-2 cursor-pointer"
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
          </PopoverContent>
        </Popover>
      </div>

      {showActions !== false && (
        <div className="absolute hidden md:flex right-5 gap-2">
          {/* Edit Style */}
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="h-12 w-12 rounded-full px-4 gap-2 cursor-pointer"
              >
                <WandSparkles size={18} />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Link Style</DialogTitle>
              </DialogHeader>

              <p className="text-sm mt-2 ">
                You need to <span className="font-bold">save</span> your changes
                to make it permanently updated
              </p>

              <Input
                type="text"
                value={editedColor}
                onChange={(e) => setEditedColor(e.target.value)}
                hidden
              />

              <span className="mt-2 text-sm font-bold">Text Color</span>
              <div className="w-full flex gap-1 mt-0 justify-between items-center relative">
                <div
                  className="w-1/2 h-9 font-bold rounded-lg flex items-center justify-center"
                  style={{
                    color: editedColor || "white",
                    textShadow: "0px 0px 1px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  Sample Text
                </div>
                <Button
                  className="w-1/2 cursor-pointer"
                  onClick={() => toggleColorPicker("color")}
                >
                  {showColorPicker ? <X /> : "Open Color Picker"}
                </Button>

                {showColorPicker && (
                  <div className="absolute z-50 top-10 right-3.5">
                    <HexColorPicker
                      color={editedColor}
                      onChange={setEditedColor}
                    />
                  </div>
                )}
              </div>

              <span className="mt-2 text-sm font-bold">Background Color</span>
              <div className="w-full flex gap-1 mt-0 justify-between items-center relative">
                <div
                  className="w-1/2 h-9 font-bold rounded-lg flex items-center justify-center"
                  style={{
                    color: editedColor || "white",
                    backgroundColor: editedColorBg || "white",
                    textShadow: "0px 0px 1px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  Sample Text
                </div>
                <Button
                  className="w-1/2 cursor-pointer"
                  onClick={() => toggleColorPicker("bg")}
                >
                  {showColorPickerBg ? <X /> : "Open Color Picker"}
                </Button>

                {showColorPickerBg && (
                  <div className="absolute z-50 top-10 right-3.5">
                    <HexColorPicker
                      color={editedColorBg}
                      onChange={setEditedColorBg}
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <DialogPrimitive.Close
                  ref={closeRef}
                  className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </DialogPrimitive.Close>
                <Button onClick={handleStyle} type="submit">
                  Save
                </Button>
              </div>
            </DialogContent>
          </Dialog>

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
                                : link.icon == null || link.icon == ""
                                  ? `/images/profil.jpeg`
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
