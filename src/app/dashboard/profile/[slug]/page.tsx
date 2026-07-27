"use client";

import { useParams } from "next/navigation";

import { ProfileEditor } from "@/components/editor/profileEditor";

export default function ProfileEditorPage() {
  const { slug } = useParams<{ slug: string }>();

  return <ProfileEditor slug={slug} />;
}
