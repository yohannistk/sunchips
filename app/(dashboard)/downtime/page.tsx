import { getDailyDowntime, getDowntimeData } from "@/actions/downtime";
import BarChart from "@/components/bar-chart";
import { Chart } from "@/components/chart";
import DateRangeFillter from "@/components/data-range-fillter";
import ParetoChart from "@/components/pareto-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ckeckDate, sumProperty } from "@/helpers";
import React from "react";

interface SearchParams {
  startDate: string;
  endDate: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

const Downtime = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const { startDate, endDate } = params;

  if (!startDate || !endDate) {
    return (
      <div className="flex flex-col gap-5">
        <h2 className="text-3xl font-bold tracking-tight">Downtime</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Downtime</h2>
          <DateRangeFillter />
        </div>
      </div>
    );
  }

  const { dailyDowntime , downtimePerMachine, downtimeByType, paretoChartForDowntime} = await getDowntimeData(startDate, endDate);
  
  return (
    <div>
      <div className="">
        <h2 className="text-3xl mb-2 font-bold tracking-tight">Downtime</h2>
        <DateRangeFillter />
        <div className="mt-4 w-1/2">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted">
                  <th className="p-3 text-left text-sm font-medium text-muted-foreground">
                    Metric
                  </th>
                  <th className="p-3 text-left text-sm font-medium text-muted-foreground">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3 text-sm text-muted-foreground">
                     Total downtime
                  </td>
                  <td className="p-3 text-2xl font-bold">
                    {(sumProperty(dailyDowntime, 'totalDowntime'))} Minutes
                  </td>
                </tr>
                {downtimeByType.map((downtime) => {
                  return (
                    <tr className="border-b" key={downtime.type}>
                    <td className="p-3 text-sm text-muted-foreground">
                      {downtime.type}
                    </td>
                    <td className="p-3 text-2xl font-bold">
                      {downtime.totalDowntime} Minutes
                    </td>
                  </tr>
                  )
                })}
                
              </tbody>
            </table>
          </div>
        <div className="mt-10">
          <p className="text-muted-foreground">
            {startDate == endDate
              ? `Downtime for day ${startDate}`
              : `Downtime data between ${startDate} and ${endDate}`}
          </p>
          <div className="grid mt-6 gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <BarChart
                chartFormatter="MINUTE"
                data={dailyDowntime}
                xKey="date"
                yKey="totalDowntime"
                title={"Daily Downtime"}
              />
            </div>

            <div className="col-span-3">
              <BarChart
                chartFormatter="MINUTE"
                data={downtimePerMachine}
                xKey="machine"
                yKey="downtime"
                title={"Daily Downtime"}
              />
            </div>
            <div className="col-span-4">
              <ParetoChart
                title="Pareto chart for Downtime"
                barDatakey="value"
                lineDataKey="cumulativePercentage"
                paretoData={paretoChartForDowntime}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Downtime;
