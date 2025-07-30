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
import { Pencil, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import Image from "next/image";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { handleEditProfileBackground } from "@/api/admin/editProfileBackground";
import { useIsMobile } from "@/hooks/use-mobile";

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
  const [gradientStart, setGradientStart] = useState("#000000");
  const [gradientEnd, setGradientEnd] = useState("#ffffff");
  const [gradientType, setGradientType] = useState<"linear" | "radial">(
    "linear"
  );
  const [gradientDirection, setGradientDirection] = useState("to right");
  const closeRef = useRef<HTMLButtonElement>(null);

  const toggleColorPicker = () => {
    setShowColorPicker((prev) => !prev);
  };

  const handleDelete = (type: string) => {
    if (type == "image") {
      setEditedColor(color || "#000");
      setGradientStart("#000000");
      setGradientEnd("#ffffff");
    } else if (type === "color") {
      setSelectedFile(null);
      setGradientStart("#000000");
      setGradientEnd("#ffffff");
    } else if (type === "gradient") {
      setEditedColor("");
      setSelectedFile(null);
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
    } else if (activeTab === "image") {
      if (!selectedFile) {
        toast.warning("Please choose a new image.");
        return;
      }
      formData.append("background_image", selectedFile);
    } else if (activeTab === "gradient") {
      if (!gradientStart || !gradientEnd) {
        toast.warning("Please pick both gradient colors.");
        return;
      }

      const gradient =
        gradientType === "linear"
          ? `linear-gradient(${gradientDirection}, ${gradientStart}, ${gradientEnd})`
          : `radial-gradient(circle, ${gradientStart}, ${gradientEnd})`;

      formData.append("background_gradient", gradient);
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

  const isMobile = useIsMobile();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="absolute top-6 right-6 cursor-pointer"
          variant={"outline"}
        >
          {!isMobile ? "Change Background" : <Pencil size={18} />}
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
            <TabsTrigger value="gradient" className="cursor-pointer">
              Gradient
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
          <TabsContent value="gradient">
            <div className="w-full flex flex-col gap-3 mt-3 items-center relative">
              <div
                className="w-full h-20 font-bold rounded-lg flex items-center justify-center border"
                style={{
                  backgroundImage:
                    gradientType === "linear"
                      ? `linear-gradient(${gradientDirection}, ${gradientStart}, ${gradientEnd})`
                      : `radial-gradient(circle, ${gradientStart}, ${gradientEnd})`,
                }}
              ></div>

              <div className="w-full flex gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <select
                    value={gradientType}
                    onChange={(e) =>
                      setGradientType(e.target.value as "linear" | "radial")
                    }
                    className="w-full border rounded-md px-2 py-1"
                  >
                    <option value="linear">Linear</option>
                    <option value="radial">Radial</option>
                  </select>
                </div>

                {gradientType === "linear" && (
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">
                      Direction
                    </label>
                    <select
                      value={gradientDirection}
                      onChange={(e) => setGradientDirection(e.target.value)}
                      className="w-full border rounded-md px-2 py-1"
                    >
                      <option value="to right">To Right</option>
                      <option value="to left">To Left</option>
                      <option value="to top">To Top</option>
                      <option value="to bottom">To Bottom</option>
                      <option value="to top right">To Top Right</option>
                      <option value="to bottom left">To Bottom Left</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="flex justify-between w-full gap-2 mt-2">
                <div className="flex-1 flex flex-col items-center">
                  <span className="text-sm font-medium mb-1">First Color</span>
                  <HexColorPicker
                    color={gradientStart}
                    onChange={setGradientStart}
                  />
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <span className="text-sm font-medium mb-1">Second Color</span>
                  <HexColorPicker
                    color={gradientEnd}
                    onChange={setGradientEnd}
                  />
                </div>
              </div>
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
                      : image
                        ? process.env.NEXT_PUBLIC_BACKEND_API_URL + "/" + image
                        : `/images/profil.jpeg`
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
