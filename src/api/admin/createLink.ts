import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

type SetLoading = (loading: boolean) => void;

export interface CreatedLink {
  id: number;
  Title: string;
  URL: string;
  Order: number;
  is_active: boolean;
}

export const HandleCreateLink = async (
  linkData: {
    Title: string;
    URL: string;
    ProfileID: number;
    Icon: File | null;
  },
  setLoading: SetLoading
): Promise<CreatedLink | null> => {
  if (!linkData.URL.trim()) return null;

  const token = getCookie("authToken");
  if (!token) return null;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);
  if (!userId) return null;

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

    if (!response.ok) {
      console.error("Error during link submission:", data.error || data);
      return null;
    }

    // The API echoes the saved row, which callers need to fix up its order.
    const link = data.link;
    return {
      id: link.id,
      Title: link.Title ?? linkData.Title,
      URL: link.URL ?? linkData.URL,
      Order: link.Order ?? 1,
      is_active: Boolean(link.is_active ?? true),
    };
  } catch (error) {
    console.error("Error submitting link:", error);
    return null;
  } finally {
    setLoading(false);
  }
};
