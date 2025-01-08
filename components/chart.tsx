"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, LabelList } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { ForwardedRef, forwardRef, LegacyRef } from "react";
type DataItem = Record<string, any>;

interface Props {
  data: DataItem[];
  xKey: string;
  yKey: string;
  yFormatter?: (value: any) => string;
  xFormatter?: (value: any) => string;
}

const chartConfig = {
  primary: {
    label: "Primary",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export const Chart = forwardRef(
  (
    { data, xKey, yKey, xFormatter, yFormatter }: Props,
    ref: ForwardedRef<HTMLDivElement> | undefined
  ) => {
    return (
      <ChartContainer
        config={chartConfig}
        className="min-h-[200px] h-72 w-full"
        ref={ref}
      >
        <BarChart accessibilityLayer data={data}>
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
            dataKey={yKey}
            tickFormatter={yFormatter}
          />
          {/* <ChartLegend
            content={<ChartLegendContent className="text-muted-foreground" />}
          /> */}
          
          <CartesianGrid vertical={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey={yKey} fill="var(--color-primary)" radius={4} />
        </BarChart>
      </ChartContainer>
    );
  }
);
