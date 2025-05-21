import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export const handleEditProfileImage = async (
  slug: string,
  formData: FormData
): Promise<boolean> => {
  const token = getCookie("authToken");
  if (!token) return false;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/profiles/${slug}/avatar`,
      {
        method: "PUT",
        headers: {
          // "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error("Failed to edit profile image");
    }

    return true;
  } catch (error) {
    console.error("Error editing profile image:", error);
    return false;
  }
};
