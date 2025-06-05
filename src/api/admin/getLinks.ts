export interface Link {
    profile_id: number;
    title: string;
    url: string;
    icon: string;
    is_active: boolean;
    total_click: number;
  }

  export async function fetchLinks(user_id: number, token: string): Promise<Link[]> {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/api/links/user/${user_id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch links");
      }
      const data = await response.json();
  
      return data.links;
    } catch (error) {
      console.error("Fetch user error:", error);
      throw error;
    }
  }