import { getPerformanceData } from "@/actions/performance";
import BarChart from "@/components/bar-chart";
import DateRangeFillter from "@/components/data-range-fillter";
import { ckeckDate } from "@/helpers";
import React from "react";
import { Card } from "@/components/ui/card"

interface SearchParams {
  startDate: string;
  endDate: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

const Performance = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const { startDate, endDate } = params;
  if (!startDate || !endDate) {
    return (
      <div className="flex flex-col gap-5">
        <h2 className="text-3xl font-bold tracking-tight">Performance</h2>
        <DateRangeFillter />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground mb-3">
            Please select a date fillter
          </p>
        </div>
      </div>
    );
  }
  const isStartDateValid = ckeckDate(startDate);
  const isEndDateValid = ckeckDate(endDate);
  if (!isStartDateValid || !isEndDateValid) {
    return (
      <div>
        <div className="">
          <h2 className="text-3xl font-bold tracking-tight">Performance</h2>
          <DateRangeFillter />
        </div>
      </div>
    );
  }

  const {
    dailyOutputByMachine,
    dailyOutput,
    dailyOutputByTeamleader,
    dailyEfficiency,
  } = await getPerformanceData(startDate, endDate);

  const sumProperty = (array : any[], propertyName : string) => {
    return array.reduce((sum, entry) => sum + (entry[propertyName] || 0), 0);
  };

  const totalOutputForSelectedInterval = sumProperty(dailyOutput, "totalActualOutput") | 0
  const averageEfficiencyForSelectedInterval = sumProperty(dailyEfficiency, "totalEfficiency") / dailyEfficiency.length | 0
 
  return (
    <div>
      <div className="">
        <h2 className="text-3xl mb-2 font-bold tracking-tight">Performance</h2>
        <DateRangeFillter from={startDate} to={endDate} />
        <div className="mt-10">
          <p className="text-muted-foreground">
            {startDate == endDate
              ? `Performance for day ${startDate}`
              : `Performance data between ${startDate} and ${endDate}`}
          </p>
            {/* Metrics Section */}
          <div className="flex items-center mt-4 gap-6">
            <Card className="p-4 ">
              <p className="text-sm text-muted-foreground">Total Output</p>
              <p className="text-2xl font-bold">{totalOutputForSelectedInterval} Kg</p>
            </Card>
            <Card className="p-4 ">
              <p className="text-sm text-muted-foreground">Efficiency</p>
              <p className="text-2xl font-bold">{averageEfficiencyForSelectedInterval.toFixed(2)}%</p>
            </Card>
          </div>
            
          <div className="grid gap-4 mt-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
            
            <div className="col-span-4">
              <BarChart
                data={dailyOutput}
                xKey="date"
                yKey="totalActualOutput"
                title={"Output"}
              />
            </div>
            <div className="col-span-3">
              <BarChart
                data={dailyOutputByTeamleader}
                xKey="teamLeader"
                yKey="totalOutput"
                title={"Output vs Team leaders"}
              />
            </div>
            <div className="col-span-4">
              <BarChart
                data={dailyEfficiency}
                xKey="machine"
                yKey="totalEfficiency"
                chartFormatter="PERCENT"
                title={"Machine vs Efficiency"}
              />
            </div>
            <div className="col-span-3">
              <BarChart
                data={dailyOutputByMachine}
                xKey="machine"
                yKey="totalOutput"
                title={"Machine vs Output"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
