import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

type SetLoading = (loading: boolean) => void;

export const HandleCreateLink = async (
  linkData: {
    Title: string;
    URL: string;
    ProfileID: number;
    Icon: File | null;
  },
  setLoading: SetLoading
): Promise<boolean | undefined> => {
  if (!linkData.URL.trim()) return;

  const token = getCookie("authToken");
  if (!token) return;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return;

  setLoading(true);

  const formData = new FormData();
  formData.append("Title", linkData.Title);
  formData.append("URL", linkData.URL);
  formData.append("ProfileID", String(linkData.ProfileID));

  if (linkData.Icon) {
    formData.append("Icon", linkData.Icon);
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/links`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const data = await response.json();

    if (response.ok) {
      return true;
    } else {
      console.error("Error during link submission:", data.error || data);
      return false;
    }
  } catch (error) {
    console.error("Error submitting link:", error);
    return false;
  } finally {
    setLoading(false);
  }
};
