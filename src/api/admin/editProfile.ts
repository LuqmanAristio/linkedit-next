import { getCookie } from "@/helper/getCookie";

export const handleEditProfile = async (
  slug: string,
  title: string,
  bio: string,
  avatar: string,
  theme: string
): Promise<boolean> => {
  const token = getCookie("authToken");
  if (!token) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/profiles/${slug}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          bio,
          avatar_url: avatar,
          theme,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to edit profile");
    }

    return true;
  } catch (error) {
    console.error("Error editing profile:", error);
    return false;
  }
};
