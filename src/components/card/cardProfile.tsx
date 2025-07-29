import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import * as DialogPrimitive from "@radix-ui/react-dialog";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { HandleDeleteProfile } from "@/api/admin/deleteProfile";
import { toast } from "sonner";

interface CardProfileProps {
  slug: string;
  title: string;
  bio: string;
  avatar: string;
  onDeleted?: () => void;
}

export function CardProfile({
  avatar,
  slug,
  title,
  bio,
  onDeleted,
}: CardProfileProps) {
  const pathname = usePathname();
  const closeRef = React.useRef<HTMLButtonElement>(null);

  const handleDelete = async (slug: string) => {
    const result = await HandleDeleteProfile(slug, () => {});

    if (!result) {
      alert("❌ Failed to delete profile.");
      return;
    }

    toast.success(`Success deleting profile!`, {
      position: `top-right`,
    });

    closeRef.current?.click();
    onDeleted?.();
  };

  return (
    <Card className="w-[100%] sm:w-[48%] md:w-[32%] lg:w-[30%] xl:w-[23%] shadow-md">
      <CardHeader className="flex items-center gap-4">
        <div className="w-[50px] h-[50px] rounded-full overflow-hidden object-cover">
          <Image
            src={
              avatar == null || avatar == ""
                ? `/images/profil.jpeg`
                : process.env.NEXT_PUBLIC_BACKEND_API_URL + "/" + avatar
            }
            alt="Avatar"
            width={50}
            height={50}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <CardTitle className="text-lg">{title || "(empty)"}</CardTitle>
          <CardDescription className="text-muted-foreground text-sm">
            @{slug}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-gray-600">{bio || "(empty)"}</p>
        <Button asChild className="mt-2">
          <Link href={`/${slug}`}>
            {process.env.NEXT_PUBLIC_HOST_URL}/{slug}
          </Link>
        </Button>
      </CardContent>

      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline" asChild>
          <Link href={`${pathname}/${slug}`}>Edit</Link>
        </Button>

        {/* Dialog Delete */}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive" className="cursor-pointer">
              Delete
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you sure you want to delete?</DialogTitle>
            </DialogHeader>
            <div className="text-sm text-gray-500">
              This action cannot be undone. This will permanently delete{" "}
              <strong>{slug}</strong> profile.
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
                className="cursor-pointer"
                onClick={() => handleDelete(slug)}
              >
                Yes, delete
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
