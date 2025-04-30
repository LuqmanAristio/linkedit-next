export interface Profile {
    bio: string;
    slug: string;
    theme: string;
    title: string;
    avatar: string;
    total_link: number;
  }

  export async function fetchProfiles(id: number, token: string): Promise<Profile> {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/profiles/${id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch profile");
      }
      const data = await response.json();
  
      const profile = {
          bio: data.profile.Bio || "",
          slug: data.profile.Slug || "",
          theme: data.profile.Theme || "",
          title: data.profile.Title || "",
          avatar: data.profile.avatar_url || "",
          total_link: data.profile.links.length || 0,
      };
  
      return profile;
    } catch (error) {
      console.error("Fetch user error:", error);
      throw error;
    }
  }