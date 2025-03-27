"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  LabelList,
} from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { ForwardedRef, forwardRef, LegacyRef } from "react";
import { formatNumber } from "@/helpers";
type DataItem = Record<string, any>;

interface Props {
  data: DataItem[];
  xKey: string;
  yKey: string;
  secondBarchartKey? : string;
  yFormatter?: (value: any) => string;
  xFormatter?: (value: any) => string;
  chartFormatter?: "PERCENT" | "KG" | "MINUTE";
}

const chartConfig = {
  primary: {
    label: "Primary",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export const Chart = forwardRef(
  (
    { data, xKey, yKey, xFormatter, yFormatter, chartFormatter, secondBarchartKey }: Props,
    ref: ForwardedRef<HTMLDivElement> | undefined
  ) => {
    return (
      <ChartContainer
        config={chartConfig}
        className="min-h-[200px] h-80 w-full"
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
          <CartesianGrid vertical={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          { secondBarchartKey && (
            <Bar dataKey={secondBarchartKey} fill="#60a5fa" radius={5}>
            <LabelList
              dataKey={secondBarchartKey}
              position="insideStart"
              style={{ fill: "#ffffff" }}
              formatter={(value: number) =>
                chartFormatter == "PERCENT"
                  ? `${formatNumber(value, 0)}%`
                  : chartFormatter == "MINUTE"
                  ? `${formatNumber(value, 0)} Min`
                  : `${formatNumber(value, 0)} Kg`
              }
            />
          </Bar>
          ) }
          <Bar dataKey={yKey} fill="var(--color-primary)" radius={5}>
            <LabelList
              dataKey={yKey}
              position="insideStart"
              style={{ fill: "#ffffff" }}
              formatter={(value: number) =>
                chartFormatter == "PERCENT"
                  ? `${formatNumber(value, 0)}%`
                  : chartFormatter == "MINUTE"
                  ? `${formatNumber(value, 0)} Min`
                  : `${formatNumber(value, 0)} Kg`
              }
            />
          </Bar>
          
        </BarChart>
      </ChartContainer>
    );
  }
);
