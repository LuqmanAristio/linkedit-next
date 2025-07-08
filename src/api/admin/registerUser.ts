export const HandleCreateUser = async (
  name: string,
  email: string,
  password: string,
): Promise<{ success: boolean; message: string }> => {
  try {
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
      // console.log("✅ Profile created successfully:", data);
      return { success: true, message: "Profile created successfully." };
    } else {
      console.error("❌ Error creating profile:", data.error || "Unknown error");
      return { success: false, message: data.error || "Registration failed." };
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("❌ Network or unexpected error:", error);
      return { success: false, message: error.message || "Unexpected error occurred." };
    } else {
      console.error("❌ Unexpected non-error value thrown:", error);
      return { success: false, message: "Unexpected error occurred." };
    }
  }
};
