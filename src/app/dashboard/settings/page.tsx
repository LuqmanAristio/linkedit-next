"use client";

import { useEffect, useState } from "react";
import { CardDashboard } from "@/components/card/cardDashboard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUserStore } from "@/stores/userStores";

export default function Settings() {
  const { user, setUser } = useUserStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    avatar: "",
  });

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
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
    console.log("Saved user:", form, avatarFile);
  };

  if (!user) {
    return (
      <CardDashboard>
        <div className="text-center py-10">No user data available.</div>
      </CardDashboard>
    );
  }

  return (
    <CardDashboard>
      <form
        onSubmit={handleSave}
        className="max-w-md mx-auto p-6 flex flex-col gap-6"
      >
        <div className="flex flex-col items-center gap-2">
          <Avatar className="w-24 h-24">
            <AvatarImage src={previewUrl || ""} alt={form.name} />
            <AvatarFallback>{form.name[0]}</AvatarFallback>
          </Avatar>
          <Input type="file" accept="image/*" onChange={handleFileChange} />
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
