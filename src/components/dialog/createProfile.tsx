"use client";

import { HandleCreateProfile } from "@/api/admin/createProfile";
import { slugAvailability } from "@/api/admin/slugAvailability";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { useProfileStore } from "@/stores/profileStores";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const CreateProfile = () => {
  const [username, setUsername] = useState<string>("");
  const [available, setAvailable] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [redirecting, setRedirecting] = useState<boolean>(false);
  const { fetchAndSetProfiles } = useProfileStore();

  const router = useRouter();
  const isInputEmpty = username.trim() === "";

  useEffect(() => {
    setAvailable(false);
    setLoading(true);

    const delayDebounce = setTimeout(() => {
      if (!isInputEmpty) {
        slugAvailability(username)
          .then((status) => {
            setAvailable(status === true);
          })
          .catch((err) => {
            toast.error(`Failed to load data slug: ${err}`, {
              position: `top-right`,
            });
          })
          .finally(() => {
            setLoading(false);
          });
      } else {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [username]);

  const handleCreate = async () => {
    if (isInputEmpty || !available) return;

    const success = await HandleCreateProfile(
      username,
      setLoading,
      setAvailable
    );
    if (success) {
      const token = getCookie("authToken");
      if (!token) return;

      const decoded = decodeJWT(token);
      const userId = decoded?.user_id;

      if (token && userId) {
        await fetchAndSetProfiles(userId, token, true);
      }
      setRedirecting(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success(`Success creating profile!`, {
        description: (
          <span className="text-[#1a1a1a]">Redirect to detail profile</span>
        ),
        position: `top-right`,
      });
      router.push(`/dashboard/profile/${username}`);
    }
  };

  return (
    <div>
      <Dialog>
        <DialogTrigger className="cursor-pointer w-full md:w-fit md:mt-0 mt-2">
          <Button className="md:w-fit w-full" asChild>
            <span>New Profile</span>
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Pick your Linkedit name</DialogTitle>
            <div className="mt-4">
              <div className="flex items-center space-x-1">
                <span className="text-sm text-muted-foreground">
                  {process.env.NEXT_PUBLIC_HOST_URL}/
                </span>
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="username"
                  className="w-full"
                />
              </div>

              {!loading && !isInputEmpty && available && (
                <div className="text-sm mt-2 text-center text-green-700">
                  <span className="font-bold">
                    {process.env.NEXT_PUBLIC_HOST_URL}/{username}
                  </span>{" "}
                  is available!
                </div>
              )}

              {!loading && !isInputEmpty && !available && (
                <div className="text-sm mt-2 text-center text-red-700">
                  <span className="font-bold">
                    {process.env.NEXT_PUBLIC_HOST_URL}/{username}
                  </span>{" "}
                  is not available!
                </div>
              )}

              <Button
                className={`w-full mt-2 ${
                  isInputEmpty || !available
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-primary text-white cursor-pointer"
                }`}
                disabled={isInputEmpty || !available || loading || redirecting}
                onClick={handleCreate}
              >
                {redirecting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="loader" />
                    <span>Redirecting...</span>
                  </div>
                ) : (
                  <span>Continue</span>
                )}
              </Button>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateProfile;
