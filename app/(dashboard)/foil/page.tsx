import { getFoilData } from "@/actions/foil";
import BarChart from "@/components/bar-chart";
import DateRangeFillter from "@/components/data-range-fillter";
import { ckeckDate } from "@/helpers";
import React from "react";
import { sumProperty } from "@/helpers"
import ParetoChart from "@/components/pareto-chart";
interface SearchParams {
  startDate: string;
  endDate: string;
}

interface PageProps {
  searchParams: Promise<SearchParams>;
}

const FoilConsumption = async ({ searchParams }: PageProps) => {
  const params = await searchParams;
  const { startDate, endDate } = params;

  if (!startDate || !endDate) {
    return (
      <div className="flex flex-col gap-5">
        <h2 className="text-3xl font-bold tracking-tight">Foil Consumption</h2>
        <DateRangeFillter />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Please select a date fillter</p>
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
          <h2 className="text-3xl font-bold tracking-tight">
            Foil Consumption
          </h2>
          <DateRangeFillter />
        </div>
      </div>
    );
  }
  const {foilEfficiencyPerSku, foilEfficiencyPerDay, efficiencyPerMachine, paretoChartDataForFoilEfficiency} = await getFoilData(startDate, endDate);
  console.log("paretoChartDataForFoilEfficiency", paretoChartDataForFoilEfficiency)
  return (
    <div>
      <div className="">
        <h2 className="text-3xl mb-2 font-bold tracking-tight">
          Foil Consumption
        </h2>
        
        <DateRangeFillter />
        <p className="text-muted-foreground mt-10">
            {startDate == endDate
              ? `Foil Consumption for day ${startDate}`
              : `Foil Consumption data between ${startDate} and ${endDate}`}
          </p>
         {/* Metrics Section */}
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
                     Average Foil Efficiency per machine
                  </td>
                  <td className="p-3 text-2xl font-bold">
                    {(sumProperty(efficiencyPerMachine, 'averageEfficiency') / efficiencyPerMachine.length).toFixed(2)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        <div className="mt-10">
          
          <div className="grid gap-2 mt-4 grid-cols-1 md:grid-cols-2">
            <div className="">
              <BarChart
                data={foilEfficiencyPerSku}
                chartFormatter="PERCENT"
                xKey="sku"
                yKey="average"
                title={"Foil efficiency per sku"}
              />
            </div>
            <div className="">
              <BarChart
                data={foilEfficiencyPerDay}
                chartFormatter="PERCENT"
                xKey="date"
                yKey="foilEfficiency"
                title={"Foil efficiency per day"}
              />
            </div>
            <div className="">
              <BarChart
                data={efficiencyPerMachine}
                chartFormatter="PERCENT"
                xKey="machine"
                yKey="averageEfficiency"
                title={"Foil efficiency per Machine"}
              />
            </div>
            <div className="">
              <ParetoChart
                title="Pareto Chart for Foil Efficiency Losses"
                barDatakey="value"
                lineDataKey="cumulativePercentage"
                paretoData={paretoChartDataForFoilEfficiency}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoilConsumption;
