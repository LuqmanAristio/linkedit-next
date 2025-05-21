import { getCookie } from "@/helper/getCookie";

type SetLoading = (loading: boolean) => void;

export const HandleDeleteProfile = async (
  slug: string,
  setLoading: SetLoading
): Promise<boolean> => {
  if (!slug.trim()) return false;

  const token = getCookie("authToken");
  if (!token) return false;

  setLoading(true);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/profiles/${slug}`,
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
      console.error("❌ Failed to delete profile:", data.error);
      return false;
    }
  } catch (error) {
    console.error("❌ Error deleting profile:", error);
    return false;
  } finally {
    setLoading(false);
  }
};
