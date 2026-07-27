import { asString, readJson } from "@/lib/safe";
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
    // console.log(response)
    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }
    const data = (await readJson(response)) as {
      user?: {
        Name?: string;
        Email?: string;
        Avatar_user?: string;
        Role?: string;
      } | null;
    } | null;

    if (!data?.user) {
      throw new Error("User response contained no user");
    }

    const user: User = {
      name: asString(data.user.Name),
      email: asString(data.user.Email),
      avatar: asString(data.user.Avatar_user),
      role: asString(data.user.Role),
    };

    useUserStore.getState().setUser(user);

    return user;
  } catch (error) {
    console.error("Fetch user error:", error);
    throw error;
  }
}
