import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export const handleEditLink = async (id: number, formData: FormData) => {
  const token = getCookie("authToken");
  if (!token) return false;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/links/${id}`,
      {
        method: "PUT",
        headers: {
          // "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    if (response.ok) {
      return true;
    } else {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to update link");
    }
  } catch (error) {
    console.error("❌ Error in updateLink API:", error);
    throw error;
  }
};
