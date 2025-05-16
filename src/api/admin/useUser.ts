import { useUserStore } from "@/stores/userStores";
export interface User {
  name: string;
  email: string;
  avatar?: string;
  role: string;
}

export async function fetchUser(id: number, token: string): Promise<User> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/users/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(response)
    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }
    const data = await response.json();

    const user = {
      name: data.user.Name,
      email: data.user.Email,
      avatar: data.user.avatar_user,
      role: data.user.role,
    };

    console.log(user);

    useUserStore.getState().setUser(user);

    return user;
  } catch (error) {
    console.error("Fetch user error:", error);
    throw error;
  }
}
