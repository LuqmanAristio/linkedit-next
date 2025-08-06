export type TimeRange = "day" | "week" | "month";

type GrowthEntry = {
  total: number;
} & (
  | { day: string; week?: never; month?: never }
  | { week: string; day?: never; month?: never }
  | { month: string; day?: never; week?: never }
);

export type MostClick = {
  title: string;
  profile: string;
  total: number;
};

export interface Profile {
  ID: number;
  user_id: number;
  Title: string;
  Slug: string;
  Bio: string;
  Theme: string;
  avatar_url: string;
  edit_token: string;
  created_at: string;
  updated_at: string;
}
export interface User {
  ID: number;
  Name: string;
  Email: string;
  Password: string;
  Role: 'client' | 'admin' | string;
  Avatar_user: string;
  Verification_code: string;
  Verified: boolean;
  Profiles: Profile | null;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: string | null;
}

export type GrowthData = {
  range: TimeRange;
  result: GrowthEntry[];
};

export type MostClickData = {
  range: TimeRange;
  data: MostClick[];
};