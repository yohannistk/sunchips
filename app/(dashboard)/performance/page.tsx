import { getPerformanceData } from "@/actions/performance";
import { Chart } from "@/components/chart";
import DateRangeFillter from "@/components/data-range-fillter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDateRangePicker } from "@/components/ui/date-range-picker";
import { ckeckDate } from "@/helpers";
import React from "react";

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
  return (
    <div>
      <div className="">
        <DateRangeFillter />
        <div className="mt-10">
          <p className="text-muted-foreground mb-3">
            Performance data from {startDate} upto {endDate}
          </p>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7">
            <div className="col-span-4">
              <Card>
                <CardHeader>
                  <CardTitle>Output</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <Chart
                    data={dailyOutput}
                    xKey="date"
                    yKey="totalActualOutput"
                    yFormatter={"Kg"}
                  />
                </CardContent>
              </Card>
            </div>
            <div className="col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle>Output vs Team leaders</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <Chart
                    data={dailyOutputByTeamleader}
                    xKey="teamLeader"
                    yKey="totalOutput"
                    yFormatter={"Kg"}
                  />
                </CardContent>
              </Card>
            </div>
            <div className="col-span-4">
              <Card>
                <CardHeader>
                  <CardTitle>Machine vs Efficiency</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <Chart
                    data={dailyEfficiency}
                    xKey="machine"
                    yKey="totalEfficiency"
                    yFormatter={"Kg"}
                  />
                </CardContent>
              </Card>
            </div>
            <div className="col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle>Machine vs Output</CardTitle>
                </CardHeader>
                <CardContent className="pl-2">
                  <Chart
                    data={dailyOutputByMachine}
                    xKey="machine"
                    yKey="totalOutput"
                    yFormatter={"Kg"}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
