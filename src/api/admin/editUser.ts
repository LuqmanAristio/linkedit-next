import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

export const handleEditUser = async (formData: FormData) => {
  const token = getCookie("authToken");
  if (!token) return false;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/users/${userId}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to update user name");
    }

    return true;
  } catch (error) {
    console.error("❌ Error in handleEditUserName:", error);
    throw error;
  }
};
