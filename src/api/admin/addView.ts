export const HandleCreateProfileView = async (
  profileId: number,
): Promise<boolean | undefined> => {
  const userAgent = window.navigator.userAgent;

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/profile/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profile_id: profileId,
          user_agent: userAgent,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      return true;
    } else {
      console.error("Error creating profile view:", data.error);
      return false;
    }
  } catch (error) {
    console.error("❌ Error creating profile view:", error);
    return false;
  }
};
