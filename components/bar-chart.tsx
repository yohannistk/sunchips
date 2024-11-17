"use client";

import React, { useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Download } from "lucide-react";
import {
  Bar,
  BarChart as ReBarChart,
  LabelList,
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
  title?: string;
  description?: string;
  yFormatter?: (value: any) => string;
  xFormatter?: (value: any) => string;
}

const BarChart = (props: Props) => {
  const { data, xKey, yKey, xFormatter, yFormatter, description, title } =
    props;

  const ref = useRef<HTMLDivElement | null>(null);

  const handleDownload = () => {
    const chartElement = ref.current;
    const svgElement = chartElement!.querySelector("svg");
    const svgString = new XMLSerializer().serializeToString(svgElement!);

    const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      svgString
    )}`;

    const link = document.createElement("a");
    link.href = dataUri;
    link.download = `chart-${Date.now()}.svg`;

    link.click();
  };

  return (
    <Card className="relative">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <button
        onClick={handleDownload}
        className="absolute p-2 hover:bg-muted-foreground/5 transition-colors rounded-full top-3 right-3"
      >
        <Download size={20} className="text-muted-foreground" />
      </button>
      <CardContent className="pl-2">
        <ResponsiveContainer ref={ref} width="100%" height={300}>
          <ReBarChart data={data}>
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
          </ReBarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default BarChart;
