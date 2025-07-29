"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Profile } from "@/api/admin/getProfileBySlug";
import Image from "next/image";
import { LinkCard } from "../card/cardLink";

export default function ProfileDisplay({ profile }: { profile: Profile }) {
  return (
    <Dialog>
      <DialogTrigger className="w-fit bg-black px-4 py-2 rounded-md text-sm font-bold text-white absolute top-17 right-6 cursor-pointer">
        Mobile Preview
      </DialogTrigger>
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Display</DialogTitle>
        </DialogHeader>
        <div
          style={{
            backgroundColor:
              profile.style?.backgroundGradient ||
              profile.style?.backgroundImage
                ? undefined
                : profile.style?.backgroundColor || "#ffffff",
            backgroundImage: profile.style?.backgroundGradient
              ? profile.style.backgroundGradient
              : profile.style?.backgroundImage
                ? `url(${process.env.NEXT_PUBLIC_BACKEND_API_URL}/${profile.style.backgroundImage})`
                : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          className="mx-auto mt-4 w-[390px] h-[844px] rounded-[2rem] border-4 border-black bg-white shadow-xl overflow-hidden relative"
        >
          <div className="flex flex-col w-full items-center justify-start h-full px-6 text-center">
            <div className="w-[150px] h-[150px] cursor-pointer rounded-full mt-14 overflow-hidden mx-auto">
              <Image
                src={
                  profile.avatar == null || profile.avatar == ""
                    ? `/images/profil.jpeg`
                    : process.env.NEXT_PUBLIC_BACKEND_API_URL +
                      `/` +
                      profile.avatar
                }
                alt="Avatar"
                width={150}
                height={150}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <span
              style={{
                color: profile.style.slugColor,
                backgroundColor: profile.style.slugBackgroundColor,
              }}
              className="text-base font-normal mt-2"
            >
              @{profile?.slug || "No Slug"}
            </span>

            <span
              style={{
                color: profile.style.titleColor,
                backgroundColor: profile.style.titleBackgroundColor,
              }}
              className="text-xl mt-4 px-2 rounded-md py-1 font-semibold"
            >
              {profile?.title || "No Title"}
            </span>

            <span
              style={{
                color: profile.style.bioColor,
                backgroundColor: profile.style.bioBackgroundColor,
              }}
              className="text-sm mt-3 px-2 py-1 rounded-md"
            >
              {profile?.bio || "No bio provided."}
            </span>

            <div className="space-y-2 mt-6 flex w-full mx-auto items-center justify-center flex-col">
              {profile.links
                .filter((link) => link.is_active)
                .sort((a, b) => {
                  if (a.Order !== b.Order) {
                    return a.Order - b.Order;
                  }
                  return a.Title.localeCompare(b.Title);
                })
                .map((link) => (
                  <LinkCard key={link.id} link={link} showActions={false} />
                ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
