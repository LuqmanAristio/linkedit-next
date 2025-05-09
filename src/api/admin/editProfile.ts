import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export const editProfile = async (
  slug: string,
  title: string,
  bio: string,
  avatar: string
): Promise<boolean> => {
  const token = getCookie("authToken");
  if (!token) return false;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/profiles/${slug}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          user_id: userId,
          slug,
          title,
          bio,
          avatar_url: avatar,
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
