"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fetchLast7DaysLinkClicksByUser, LinkClickData } from "@/api/admin/getAnalytic";

export default function LinkClickChart() {
  const [data, setData] = useState<LinkClickData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLast7DaysLinkClicksByUser().then((clicks) => {
      setData(clicks);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-sm text-gray-500">Loading chart...</div>;

  return (
    <div className="mt-6 w-full h-[90%]">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#2563eb"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
