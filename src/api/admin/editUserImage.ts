import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export const handleEditUserImage = async (
  email: string,
  formData: FormData
): Promise<boolean> => {
  const token = getCookie("authToken");
  if (!token) return false;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/users/${email}/avatar`,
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
      throw new Error("Failed to edit user image");
    }

    return true;
  } catch (error) {
    console.error("Error editing user image:", error);
    return false;
  }
};
