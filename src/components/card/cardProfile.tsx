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

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface CardProfileProps {
  avatarUrl?: string;
  slug: string;
  title: string;
  bio: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function CardProfile({
  avatarUrl = "/images/profil.jpeg",
  slug,
  title,
  bio,
  onDelete,
}: CardProfileProps) {
  const pathname = usePathname();

  return (
    <Card className="w-[24%] sm:w-[48%] md:w-[32%] lg:w-[30%] xl:w-[23%] shadow-md">
      <CardHeader className="flex items-center gap-4">
        <Image
          src={avatarUrl}
          alt="Avatar"
          width={48}
          height={48}
          className="rounded-full"
        />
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
          <Link href={`/${slug}`}>linktree.id/{slug}</Link>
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
              <Button variant="outline" className="cursor-pointer">
                Cancel
              </Button>
              <Button
                variant="destructive"
                className="cursor-pointer"
                onClick={onDelete}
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
