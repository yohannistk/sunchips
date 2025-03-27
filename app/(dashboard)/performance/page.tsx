import { getPerformanceData } from "@/actions/performance";
import ScheduleAttainment from "@/components/schedule-attainment";
import BarChart from "@/components/bar-chart";
import DateRangeFillter from "@/components/data-range-fillter";
import { ckeckDate, formatNumber, sumProperty } from "@/helpers";
import React from "react";
import BailerEfficiency from "@/components/bailer-efficiency";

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
    averageEfficiency,
    outPutPerSku,
    gramGiveAway
  } = await getPerformanceData(startDate, endDate);

  const totalOutputForSelectedInterval =
    sumProperty(dailyOutput, "totalActualOutput") | 0;
  const averageEfficiencyForSelectedInterval =
    (sumProperty(averageEfficiency, "averageEfficiency") / averageEfficiency.length) |
    0;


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
                      Total Output
                    </td>
                    <td className="p-3 text-2xl font-bold">
                      {totalOutputForSelectedInterval} Kg
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 text-sm text-muted-foreground">
                      Average Machine Efficiency
                    </td>
                    <td className="p-3 text-2xl font-bold">
                      {averageEfficiencyForSelectedInterval.toFixed(2)}%
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 text-sm text-muted-foreground">
                      Gram Giveaway
                    </td>
                    <td className="p-3 text-2xl font-bold">
                      {formatNumber(gramGiveAway, 1)}%
                    </td>
                  </tr>
                </tbody>
              </table>
          </div>
          <ScheduleAttainment actualValues={outPutPerSku}/>
          <BailerEfficiency actualValues={outPutPerSku}/>
          <div className="grid gap-4 mt-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <BarChart
                data={dailyOutput.length >  7 ? [{date : `${startDate} up to ${endDate}`, totalActualOutput : formatNumber(sumProperty(dailyOutput, "totalActualOutput"), 2)}] : dailyOutput}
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
                data={averageEfficiency}
                secondBarchartKey="averageActualEfficiency"
                xKey="machine"
                yKey="averageEfficiency"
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
            <div className="col-span-4">
              <BarChart
                data={outPutPerSku}
                xKey="sku"
                yKey="output"
                title={"Output per sku"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
