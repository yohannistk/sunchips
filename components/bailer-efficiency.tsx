"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { calculateBailerNeededPerSku } from "@/helpers";

interface Props {
  actualValues: { sku: "24" | "76" | "12"; output: number }[];
}

const BailerEfficiency: React.FC<Props> = ({ actualValues }) => {
  const [usedBailer, setUsedBailer] = useState<{ [key: string]: string }>({
    "24": "",
    "76": "",
    "12": "",
  });

  const handleInputChange = (sku: string, value: string) => {
    setUsedBailer((prev) => ({
      ...prev,
      [sku]: value || "",
    }));
  };

  const calculateEfficiency = (recommended: number, used: number) => {
    if (used === 0 || isNaN(used)) return 0;
    return parseFloat(((recommended / used) * 100).toFixed(2));
  };

  const totalEfficiency = actualValues.reduce((total, item) => {
    const recommended = Math.round(
      item.output / calculateBailerNeededPerSku(item.sku)
    );
    const used = parseFloat(usedBailer[item.sku]) || 0;
    return total + calculateEfficiency(recommended, used);
  }, 0);

  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold mb-6">Bailer Efficiency</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle>Input Used Bailer Per Sku</CardTitle>
          </CardHeader>
          <CardContent>
            {actualValues.map((item) => (
              <div key={item.sku} className="mb-4">
                <Label htmlFor={`sku-${item.sku}`}>SKU {item.sku}</Label>
                <Input
                  id={`sku-${item.sku}`}
                  type="text"
                  placeholder={`Used bailer for SKU ${item.sku}`}
                  value={usedBailer[item.sku]}
                  onChange={(e) => handleInputChange(item.sku, e.target.value)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recommended Bailer */}
        <Card>
          <CardHeader>
            <CardTitle>Bailer Usage Based On Output</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {actualValues.map((item) => {
                const recommended = Math.round(
                  item.output / calculateBailerNeededPerSku(item.sku)
                );
                return (
                  <div key={item.sku} className="p-3 border rounded-lg shadow-sm">
                    <p className="text-lg font-semibold">SKU: {item.sku}</p>
                    <p className="text-gray-600">Output: {item.output} kg</p>
                    <p className="text-gray-800 font-medium">
                      Recommended Bailer: {recommended}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Efficiency Display Section */}
        <Card>
          <CardHeader>
            <CardTitle>Efficiency Results</CardTitle>
          </CardHeader>
          <CardContent>
            {actualValues.map((item) => {
              const recommended = Math.round(
                item.output / calculateBailerNeededPerSku(item.sku)
              );
              const used = parseFloat(usedBailer[item.sku]) || 0;
              const efficiency = calculateEfficiency(recommended, used);
              console.log(used, recommended, item.sku, efficiency)
              return (
                <div key={item.sku} className="mb-4">
                  <p className="font-medium">SKU {item.sku}</p>
                  <p>
                    Efficiency:{" "}
                    <span className={efficiency < 90 ? "text-red-600" : "text-green-600"}>
                      {efficiency}%
                    </span>
                  </p>
                </div>
              );
            })}
            <div className="mt-6 pt-4 border-t">
              <p className={(totalEfficiency / actualValues.length) < 90 ? "text-red-600 font-bold" : "text-green-600  font-bold"}>
                Total Efficiency: {(totalEfficiency / actualValues.length).toFixed(2)}%
              </p>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default BailerEfficiency;
