import * as React from "react";
import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import Image from "next/image";
import { Button } from "../ui/button";
import { handleEditUserImage } from "@/api/admin/editUserImage";
import { toast } from "sonner";

interface EditUserImageDialogProps {
  email: string;
  avatar: string;
  setShouldRefetch?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const EditUserImageDialog: React.FC<EditUserImageDialogProps> = ({
  email,
  avatar = "",
  setShouldRefetch,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const handleUploadAvatar = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("avatar", selectedFile);

    const success = await handleEditUserImage(email, formData);

    if (success) {
      closeRef.current?.click();
      if (setShouldRefetch) {
        setShouldRefetch((prev) => !prev);
      }
      toast.success(`Success updating user profile image!`, {
        position: `top-right`,
      });
    } else {
      toast.error(`Failed updating user profile image!`, {
        position: `top-right`,
      });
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
      <DialogTrigger className="w-fit mx-auto">
        <div className="w-[150px] h-[150px] cursor-pointer rounded-full overflow-hidden mx-auto">
          <Image
            src={
              avatar == null || avatar == ""
                ? `/images/profil.jpeg`
                : process.env.NEXT_PUBLIC_BACKEND_API_URL + "/" + avatar
            }
            alt="Avatar"
            width={150}
            height={150}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit User Image</DialogTitle>
        </DialogHeader>

        <div className="w-[200px] h-[200px] rounded-full overflow-hidden mx-auto">
          <Image
            src={
              previewAvatar
                ? previewAvatar
                : avatar
                  ? process.env.NEXT_PUBLIC_BACKEND_API_URL + "/" + avatar
                  : `/images/profil.jpeg`
            }
            alt="Avatar"
            width={200}
            height={200}
            className="w-full h-full object-cover"
            loading="lazy"
          />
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
        />

        <div className="flex justify-end gap-2 pt-4">
          <DialogPrimitive.Close
            ref={closeRef}
            className="cursor-pointer border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </DialogPrimitive.Close>
          <Button
            onClick={() => {
              handleUploadAvatar();
            }}
          >
            Save
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditUserImageDialog;
