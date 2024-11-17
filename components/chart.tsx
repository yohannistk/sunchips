"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type DataItem = Record<string, any>;

interface Props {
  data: DataItem[];
  xKey: string;
  yKey: string;
  yFormatter?: (value: any) => string;
  xFormatter?: (value: any) => string;
}

export function Chart({ data, xKey, yKey, yFormatter, xFormatter }: Props) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis
          dataKey={xKey}
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          tickMargin={10}
          tickFormatter={xFormatter}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickSize={0}
          tickFormatter={yFormatter}
        />
        <Tooltip />
        <Bar
          dataKey={yKey}
          fill="currentColor"
          radius={[4, 4, 0, 0]}
          className="fill-primary"
        >
          <LabelList dataKey={yKey} position="top" className="text-sm" />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
