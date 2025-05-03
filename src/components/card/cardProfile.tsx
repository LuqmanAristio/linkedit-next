import * as React from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface CardProfileProps {
  avatarUrl: string;
  slug: string;
  title: string;
  bio: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function CardProfile({
  avatarUrl,
  slug,
  title,
  bio,
  onEdit,
  onDelete,
}: CardProfileProps) {
  const pathname = usePathname();
  return (
    <Card className="w-[350px] shadow-md">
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
          <Link href={`${pathname}/${slug}`}>linktree.id/{slug}</Link>
        </Button>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline" onClick={onEdit}>
          Edit
        </Button>
        <Button variant="destructive" onClick={onDelete}>
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
