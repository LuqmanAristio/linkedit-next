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

export type GrowthData = {
  range: TimeRange;
  result: GrowthEntry[];
};

export type MostClickData = {
  range: TimeRange;
  data: MostClick[];
};