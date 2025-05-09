import { getCookie } from "@/helper/getCookie";

type SetLoading = (loading: boolean) => void;

export const HandleDeleteLink = async (
  id: number,
  setLoading: SetLoading
): Promise<boolean> => {
  if (!id) return false;

  const token = getCookie("authToken");
  if (!token) return false;

  setLoading(true);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/links/${id}`,
      {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      return true;
    } else {
      console.error("❌ Failed to delete link:", data.error);
      return false;
    }
  } catch (error) {
    console.error("❌ Error deleting link:", error);
    return false;
  } finally {
    setLoading(false);
  }
};
