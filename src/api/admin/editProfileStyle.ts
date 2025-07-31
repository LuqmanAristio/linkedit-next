import { getCookie } from "@/helper/getCookie";

export const handleEditProfileStyle = async (
  profileId: number,
  backgroundColor: string,
  titleColor: string,
  bioColor: string,
  font: string,
  backgroundImage: string,
  slugColor?: string,
  slugBackgroundColor?: string,
  titleBackgroundColor?: string,
  bioBackgroundColor?: string,
  backgroundGradient?: string,
): Promise<boolean> => {
  const token = getCookie("authToken");
  if (!token) return false;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/profileStyle/${profileId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          background_color: backgroundColor,
          title_color: titleColor,
          bio_color: bioColor,
          font,
          background_image: backgroundImage,
          slug_color: slugColor,
          title_background_color: titleBackgroundColor,
          bio_background_color: bioBackgroundColor,
          slug_background_color: slugBackgroundColor,
          background_gradient: backgroundGradient,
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
