import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export interface LinkData {
  id: number;
  url: string;
  title: string;
  icon: string;
  is_active: boolean;
  order: number;
}

export const handleEditLink = async (
  id: number,
  data: Omit<LinkData, "id">
) => {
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
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to update link");
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("❌ Error in updateLink API:", error);
    throw error;
  }
};
