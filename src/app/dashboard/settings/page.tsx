"use client";

import { useEffect, useState } from "react";
import { CardDashboard } from "@/components/card/cardDashboard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/stores/userStores";
import EditUserImageDialog from "@/components/dialog/editUserImage";

export default function Settings() {
  const { user, setUser } = useUserStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    avatar: "",
  });

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name,
        email: user.email,
        avatar: user.avatar || "",
      });
      setPreviewUrl(user.avatar || null);
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulasi update user
    setUser({
      name: form.name,
      email: form.email,
      avatar: previewUrl || "",
    });

    // TODO: Kirim ke backend jika perlu
    // console.log("Saved user:", form, avatarFile);
  };

  if (!user) {
    return (
      <CardDashboard>
        <div className="text-center py-10">No user data available.</div>
      </CardDashboard>
    );
  }

  return (
    <CardDashboard className="w-2/5 mx-auto">
      <form
        onSubmit={handleSave}
        className="max-w-md mx-auto p-6 flex flex-col gap-6"
      >
        <div className="flex flex-col items-center gap-2">
          <EditUserImageDialog
            email={user.email}
            avatar={user.avatar || ""}
            // setShouldRefetch={setShouldRefetch}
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
