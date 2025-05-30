export const HandleCreateLinkClick = async (
  profileId: number,
  linkId: number,
): Promise<boolean | undefined> => {
  const userAgent = window.navigator.userAgent;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/link/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profile_id: profileId,
          link_id: linkId,
          user_agent: userAgent,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      return true;
    } else {
      console.error("Error creating link click:", data.error);
      return false;
    }
  } catch (error) {
    console.error("❌ Error creating link click:", error);
    return false;
  }
};
