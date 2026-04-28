"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useDataStore } from "../../store/useDataStore";

export default function BarChartComponent() {
  const data = useDataStore((state) => state.data);
  const chartConfig = useDataStore((state) => state.chartConfig);

  if (!data.length) return <p>No data for chart</p>;

  // 🔥 Use AI config if available
  const xKey = chartConfig?.x || Object.keys(data[0])[0];
  const yKey = chartConfig?.y || Object.keys(data[0])[1];

  return (
    <BarChart width={500} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey={xKey} />
      <YAxis />
      <Tooltip />
      <Bar dataKey={yKey} fill="#8884d8" />
    </BarChart>
  );
}