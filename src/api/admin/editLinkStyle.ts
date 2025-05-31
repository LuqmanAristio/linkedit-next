import { getCookie } from "@/helper/getCookie";

export const handleEditLinkStyle = async (
  linkId: number,
  backgroundColor: string,
  textColor: string,
  font: string,
): Promise<boolean> => {
  const token = getCookie("authToken");
  if (!token) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/linkStyle/${linkId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          background_color: backgroundColor,
          text_color: textColor,
          font,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to edit profile style");
    }

    return true;
  } catch (error) {
    console.error("Error editing profile style:", error);
    return false;
  }
};
