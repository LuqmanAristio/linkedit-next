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

interface EditFieldDialogProps {
  label: string;
  value: string;
  onSave: (newValue: string) => void;
  placeholder?: string;
  contentFontSize?: string;
  titleFontSize?: string;
}

export default function EditFieldDialog({
  label,
  value,
  onSave,
  placeholder = "Enter new value",
  titleFontSize = "text-base",
  contentFontSize = "text-sm",
}: EditFieldDialogProps) {
  const [editedValue, setEditedValue] = useState(value);
  const closeRef = useRef<HTMLButtonElement>(null);

  const handleSave = () => {
    onSave(editedValue);
    closeRef.current?.click(); 
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="flex flex-col items-center justify-center w-fit cursor-pointer">
          <span className={`text-${titleFontSize} font-bold`}>{label}</span>
          <span className={`font-normal mt-1 text-${contentFontSize} border hover:bg-gray-100 rounded-lg px-4 py-1 border-gray-200`}>
            {value || "-"}
          </span>
        </div>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit {label}</DialogTitle>
        </DialogHeader>

        <p className="text-sm mt-2 ">You need to <span className="font-bold">save</span> your changes to make it permanently updated</p>

        <div className="pt-0">
          <Input
            type="text"
            value={editedValue}
            onChange={(e) => setEditedValue(e.target.value)}
            placeholder={placeholder}
          />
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
