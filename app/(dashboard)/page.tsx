import { getDashBoardData } from "@/actions/performance";
import { Chart } from "@/components/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardOutputData } from "@/types";
import { SigmaIcon } from "lucide-react";

export default async function DashboardPage() {
  const {
    totalOutput,
    totalOutputByFlavor,
    outputPerMachine,
    totalOutputBySku,
    totalOutputByTeamLeader,
    totalOutputForCurrentMonth,
    machineEfficiency,
  }: DashboardOutputData = await getDashBoardData();
  const chakalakaOutput = totalOutputByFlavor.find(
    (flavor) => flavor.flavor === "Chakalaka"
  );
  const formattedChakalakaOutput = chakalakaOutput
    ? chakalakaOutput.totalOutput.toLocaleString()
    : "N/A";
  const masalaOutput = totalOutputByFlavor.find(
    (flavor) => flavor.flavor == "Masala"
  );
  const formattedmasalaOutput = masalaOutput
    ? masalaOutput.totalOutput.toLocaleString()
    : "N/A";

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Output</CardTitle>
            <SigmaIcon />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalOutput.toLocaleString()} Kg
            </div>
            <p className="text-xs text-muted-foreground">All time output</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <SigmaIcon />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalOutputForCurrentMonth.totalOutput.toLocaleString()} Kg
            </div>
            <p className="text-xs text-muted-foreground">
              {totalOutputForCurrentMonth.percentageChange} from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chakalaka</CardTitle>
            <SigmaIcon />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formattedChakalakaOutput} Kg
            </div>
            <p className="text-xs text-muted-foreground">
              +180.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Masala</CardTitle>
            <SigmaIcon />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formattedmasalaOutput} Kg</div>
            <p className="text-xs text-muted-foreground">
              +19% from last month
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Output vs Machine</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <Chart
                data={outputPerMachine}
                xKey="machine"
                yKey="totalOutput"
                yFormatter={"Kg"}
              />
            </CardContent>
          </Card>
        </div>
        <div className="col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Output vs Team Leader</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <Chart
                data={totalOutputByTeamLeader}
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
                data={machineEfficiency}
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
              <CardTitle>Output vs Sku</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <Chart
                data={totalOutputBySku}
                xKey="Sku"
                yKey="totalOutput"
                yFormatter={"Kg"}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
