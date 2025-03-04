"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useState } from "react";

interface Props {
  actualValues: { sku: string; output: number }[];
}

const ScheduleAttainment: React.FC<Props> = ({ actualValues }) => {
  const [plannedData, setPlannedData] = useState<{ [key: string]: string }>({
    "24": "",
    "76": "",
    "12": "",
  });

  const handleInputChange = (sku: string, value: string) => {
    setPlannedData((prev) => ({
      ...prev,
      [sku]: value || "",
    }));
  };

  const calculateAccuracy = (output: number, theoretical: number) => {
    if (theoretical === 0) return 0;
    return parseFloat(((output / theoretical) * 100).toFixed(2));
  };

  const totalAccuracy = actualValues.reduce((total, item) => {
    const accuracy = calculateAccuracy(
      item.output,
      parseFloat(plannedData[item.sku])
    );
    return total + accuracy;
  }, 0);

  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold mb-6">Schedule Attainment</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle>Input Planned Values</CardTitle>
          </CardHeader>
          <CardContent>
            {actualValues.map((item) => (
              <div key={item.sku} className="mb-4">
                <Label htmlFor={`sku-${item.sku}`}>SKU {item.sku}</Label>
                <Input
                  id={`sku-${item.sku}`}
                  type="text"
                  placeholder="Enter planned value"
                  value={plannedData[item.sku]}
                  onChange={(e) => handleInputChange(item.sku, e.target.value)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Accuracy Display Section */}
        <Card>
          <CardHeader>
            <CardTitle>Accuracy Results</CardTitle>
          </CardHeader>
          <CardContent>
            {actualValues.map((item) => (
              <div key={item.sku} className="mb-4">
                <p className="font-medium">Sku {item.sku}</p>
                <p 
                >
                Accuracy:{" "}
                  {calculateAccuracy(
                    item.output,
                    parseFloat(plannedData[item.sku])
                  )}
                  %
                </p>
              </div>
            ))}
            <div className="mt-6 pt-4 border-t">
              <p className="font-bold">Total Accuracy: {(totalAccuracy / actualValues.length).toFixed(2)}%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ScheduleAttainment;