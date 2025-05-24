import { HexColorPicker } from "react-colorful";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import Image from "next/image";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { handleEditProfileBackground } from "@/api/admin/editProfileBackground";

interface EditProfileBackgroundDialogProps {
  color?: string;
  image?: string;
  id: number;
  setShouldRefetch?: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function EditProfileBackgroundDialog({
  color,
  image,
  id,
  setShouldRefetch,
}: EditProfileBackgroundDialogProps) {
  const [editedColor, setEditedColor] = useState(color);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [activeTab, setActiveTab] = useState("color");
  const closeRef = useRef<HTMLButtonElement>(null);

  const toggleColorPicker = () => {
    setShowColorPicker((prev) => !prev);
  };

  const handleDelete = (type: string) => {
    if (type == "image") {
      setEditedColor(color || "#000");
    } else {
      setPreviewAvatar(null);
    }
  };

  const handleChangeBackground = async () => {
    const formData = new FormData();

    if (activeTab === "color") {
      if (!editedColor || editedColor === color) {
        toast.warning("Please pick a new color.");
        return;
      }
      formData.append("background_color", editedColor);
      setSelectedFile(null); // ensure file is not used
    } else if (activeTab === "image") {
      if (!selectedFile) {
        toast.warning("Please choose a new image.");
        return;
      }
      formData.append("background_image", selectedFile);
      setEditedColor(""); // ensure color is not used
    }

    const success = await handleEditProfileBackground(id, formData);

    if (success) {
      closeRef.current?.click();
      if (setShouldRefetch) {
        setShouldRefetch((prev) => !prev);
      }
      toast.success("Success updating profile background!", {
        position: "top-right",
      });
    } else {
      alert("Failed to update profile background.");
    }
  };

  useEffect(() => {
    return () => {
      if (previewAvatar) {
        URL.revokeObjectURL(previewAvatar);
      }
    };
  }, [previewAvatar]);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="absolute top-6 right-6 cursor-pointer"
          variant={"outline"}
        >
          Change Background
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change Background</DialogTitle>
        </DialogHeader>

        <Tabs
          defaultValue="background"
          onValueChange={(value) => {
            setActiveTab(value);
            handleDelete(value);
          }}
          className="w-full mt-2"
          value={activeTab}
        >
          <TabsList className="w-full h-10">
            <TabsTrigger value="color" className="cursor-pointer">
              Color
            </TabsTrigger>
            <TabsTrigger value="image" className="cursor-pointer">
              Background
            </TabsTrigger>
          </TabsList>
          <TabsContent value="color">
            <div className="w-full flex flex-col gap-1 mt-3 justify-between items-center relative">
              <div
                className="w-full h-20 font-bold rounded-lg flex items-center border-1 justify-center"
                style={{ backgroundColor: editedColor || "black" }}
              ></div>
              <Button
                className="w-full mt-1 cursor-pointer"
                onClick={toggleColorPicker}
              >
                {showColorPicker ? <X /> : "Open Color Picker"}
              </Button>

              {showColorPicker && (
                <div className="absolute top-32">
                  <HexColorPicker
                    color={editedColor}
                    onChange={(color) => setEditedColor(String(color))}
                  />
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="image" className="text-center mt-4">
            {!previewAvatar && !image && (
              <span className="text-lg font-bold">Not set</span>
            )}

            <div className="w-full bg-red-500 h-fit rounded-md overflow-hidden mx-auto">
              {(previewAvatar || image) && (
                <Image
                  src={
                    previewAvatar
                      ? previewAvatar
                      : process.env.NEXT_PUBLIC_BACKEND_API_URL + "/" + image
                  }
                  alt="Avatar"
                  width={400}
                  height={200}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              )}
            </div>

            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const previewUrl = URL.createObjectURL(file);
                  setPreviewAvatar(previewUrl);
                  setSelectedFile(file);
                }
              }}
              className="mt-2"
            />
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4">
          <DialogPrimitive.Close
            ref={closeRef}
            className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </DialogPrimitive.Close>
          <Button onClick={handleChangeBackground}>Confirm</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
