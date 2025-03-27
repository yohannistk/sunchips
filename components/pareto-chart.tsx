'use client'; 


import React, { useRef } from 'react';
import {  Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Line, ComposedChart, LabelList } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Download } from "lucide-react";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  primary: {
    label: "Primary",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

interface ParetoData {
    category : string,
    value : number,
    cumulativePercentage : number
}

interface Props {
   paretoData : ParetoData[]
   title?: string;
   description?: string;
   barDatakey: string;
   lineDataKey: string;
}


const ParetoChart = ({ paretoData, barDatakey, lineDataKey, description, title }: Props) => {

  const ref = useRef<HTMLDivElement | null>(null);

  const handleDownload = () => {
    const chartElement = ref.current;
    const svgElement = chartElement!.querySelector("svg");
    if (!svgElement) return;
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
    <ChartContainer
        config={chartConfig}
        className="min-h-[200px] h-72 w-full"
      >
      <ComposedChart
        data={paretoData}
      >
        <XAxis dataKey="category" />
        <YAxis yAxisId="left" orientation="left" />
        <CartesianGrid vertical={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <YAxis yAxisId="right" orientation="right"  />
        <Tooltip />
        <Bar yAxisId="left" radius={5} fill="var(--color-primary)"  dataKey={barDatakey} name="Loss Value" >
        <LabelList
              dataKey={barDatakey}
              position="insideStart"
              style={{ fill: "#ffffff" }}
              
            />
        </Bar>
        
        <Line
          yAxisId="right"
          type="monotone"
          dataKey={lineDataKey}
          name="Cumulative %"
        />
      </ComposedChart>
      </ChartContainer>
      
    </CardContent>
  </Card>
  );
};

export default ParetoChart;


