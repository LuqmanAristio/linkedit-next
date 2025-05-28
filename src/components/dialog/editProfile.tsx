"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { X } from "lucide-react";
interface EditFieldDialogProps {
  label: string;
  value: string;
  onSave: (newValue: string, newColor?: string, newColorBg?: string) => void;
  placeholder?: string;
  contentFontSize?: string;
  titleFontSize?: string;
  color?: string;
  bgcolor?: string;
}

export default function EditFieldDialog({
  label,
  value,
  onSave,
  placeholder = "Enter new value",
  contentFontSize = "text-sm",
  color,
  bgcolor,
}: EditFieldDialogProps) {
  const [editedValue, setEditedValue] = useState(value);
  const [editedColor, setEditedColor] = useState(color);
  const [editedColorBg, setEditedColorBg] = useState(bgcolor);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showColorPickerBg, setShowColorPickerBg] = useState(false);

  const toggleColorPicker = (type: string) => {
    if (type == "color") {
      setShowColorPicker((prev) => !prev);
    }
    if (type == "bg") {
      setShowColorPickerBg((prev) => !prev);
    }
  };

  const closeRef = useRef<HTMLButtonElement>(null);

  const handleSave = () => {
    onSave(editedValue, editedColor, editedColorBg);
    closeRef.current?.click();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {label &&
          (label === "Slug" ? (
            <span
              style={{
                color: color || "white",
                ...(bgcolor && { backgroundColor: bgcolor }),
              }}
              className="text-lg cursor-pointer w-fit mx-auto px-2 rounded-sm mt-1 font-bold text-muted-foreground"
            >
              @{value}
            </span>
          ) : (
            <div className="flex flex-col items-center justify-center w-fit cursor-pointer">
              <span
                style={{
                  color: color || "white",
                  ...(bgcolor && { backgroundColor: bgcolor }),
                }}
                className={`font-normal mt-1 text-${contentFontSize} border  rounded-lg px-4 py-1 border-gray-200`}
              >
                {value || "-"}
              </span>
            </div>
          ))}
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit {label}</DialogTitle>
        </DialogHeader>

        <p className="text-sm mt-2 ">
          You need to <span className="font-bold">save</span> your changes to
          make it permanently updated
        </p>

        {label && label != "Slug" && (
          <div className="pt-0">
            <Input
              type="text"
              value={editedValue}
              onChange={(e) => setEditedValue(e.target.value)}
              placeholder={placeholder}
            />
          </div>
        )}

        <Input
          type="text"
          value={editedColor}
          onChange={(e) => setEditedColor(e.target.value)}
          placeholder={placeholder}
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
            onClick={() => {
              toggleColorPicker("color");
            }}
          >
            {showColorPicker ? <X /> : "Open Color Picker"}
          </Button>

          {showColorPicker && (
            <div className="absolute z-50 top-10 right-3.5">
              <HexColorPicker color={editedColor} onChange={setEditedColor} />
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
            onClick={() => {
              toggleColorPicker("bg");
            }}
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
          <Button onClick={handleSave}>Confirm</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
