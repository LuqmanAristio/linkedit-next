export const HandleCreateUser = async (
  name: string,
  email: string,
  password: string,
  setLoading?: (state: boolean) => void,
  setAvailable?: (state: boolean) => void
): Promise<void> => {
  try {
    setLoading?.(true);

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/register`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      console.log("✅ Profile created successfully:", data);
    } else {
      console.error(
        "❌ Error creating profile:",
        data.error || "Unknown error"
      );
      setAvailable?.(false);
    }
  } catch (error) {
    console.error("❌ Network or unexpected error:", error);
  } finally {
    setLoading?.(false);
  }
};
