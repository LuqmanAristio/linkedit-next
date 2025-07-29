"use client";

import { useEffect, useState } from "react";
import { CardDashboard } from "@/components/card/cardDashboard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/stores/userStores";
import EditUserImageDialog from "@/components/dialog/editUserImage";
import { handleEditUser } from "@/api/admin/editUser";
import { fetchUser } from "@/api/admin/useUser";
import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";
import { SkeletonSettings } from "@/components/loading/skeletonLoading";
import { toast } from "sonner";

export default function Settings() {
  const { user, setUser } = useUserStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    avatar: "",
  });
  const [shouldRefetch, setShouldRefetch] = useState(false);

  // const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name,
        email: user.email,
        avatar: user.avatar || "",
      });
      // setPreviewUrl(user.avatar || null);
    }
  }, [user]);

  useEffect(() => {
    const refetchUser = async () => {
      const token = getCookie("authToken");
      if (!token) return;

      const decoded = decodeJWT(token);
      const userId = decoded?.user_id;

      if (userId) {
        fetchUser(userId, token)
          .then(setUser)
          .catch((err) => {
            toast.error(`Failed to fetch user data: ${err}`, {
              position: `top-right`,
            });
          });
      }
    };

    if (shouldRefetch) {
      refetchUser();
    }
  }, [shouldRefetch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);

    try {
      const success = await handleEditUser(formData);
      if (success) {
        setUser({
          ...user,
          name: form.name,
          email: form.email,
        });

        toast.success(`Success updating user info!`, {
          position: `top-right`,
        });
      }
    } catch (error) {
      toast.error(`Failed updating user info: ${error}`, {
        position: `top-right`,
      });
    }
  };

  if (!user) {
    return <SkeletonSettings />;
  }

  return (
    <CardDashboard className="md:w-2/5 mx-auto">
      <form
        onSubmit={handleSave}
        className="max-w-md mx-auto p-6 flex flex-col gap-6"
      >
        <div className="flex flex-col items-center gap-2">
          <EditUserImageDialog
            email={user.email}
            avatar={user.avatar || ""}
            setShouldRefetch={setShouldRefetch}
          />
          <p className="text-sm text-gray-500">Click image to change</p>
        </div>

        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="mt-2"
            disabled
          />
        </div>

        <Button type="submit" className="w-full">
          Save
        </Button>
      </form>
    </CardDashboard>
  );
}
