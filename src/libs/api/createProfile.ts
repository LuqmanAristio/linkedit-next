import { decodeJWT } from "@/helper/decrypt";
import { getCookie } from "@/helper/getCookie";

type SetLoading = (loading: boolean) => void;
type SetAvailable = (available: boolean) => void;

export const HandleCreateProfile = async (
  username: string,
  setLoading: SetLoading,
  setAvailable: SetAvailable,
  edit_token?: string,
) => {
  if (!username.trim()) return;

  const token = getCookie("authToken");
  if (!token) return;

  const decoded = decodeJWT(token);
  const userId = Number(decoded?.user_id);

  if(!userId) return;

  setLoading(true);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/profiles`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
            user_id: userId,
            slug: username,
            title: "",
            bio: "",
            avatar_url: "",
            theme: "",
            edit_token: edit_token ? edit_token : `token-${username}`,
          }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      console.log("Profile created successfully:", data);
    } else {
      console.error("Error creating profile:", data.error);
      setAvailable(false);
    }
  } catch (error) {
    console.error("❌ Error submitting profile:", error);
  } finally {
    setLoading(false);
  }
};
