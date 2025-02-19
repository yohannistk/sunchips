import { readGoogleSheet } from "@/config/google";
import { formatData, generateDateRange } from "@/helpers";
import { FoilConsumption } from "@/types";
import _ from "lodash";

export const getFoilFoilEfficiencyPerMachine = async (
  startDate: string,
  endDate: string
) => {
  const foilConsumption = await readGoogleSheet("Machine Performance");
  const formattedData: FoilConsumption[] = formatData(foilConsumption!);
  const allDates = generateDateRange(startDate, endDate);
  const filteredUsingDate = _.filter(formattedData, (item) => {
    const itemDate = new Date(item.Date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return itemDate >= start && itemDate <= end;
  });
  const groupedData = _.groupBy(filteredUsingDate, "Date");
  const result = _.mapValues(allDates, (date) => {
    const dateGroup = groupedData[date];
    return {
      date: date,
      foilEfficiency: dateGroup
        ? Math.round(_.meanBy(dateGroup, (row) =>parseFloat(row["Percentage Of Foil Efficiency"]))): 0,
    };
  });
  const listOfObjects = _.values(result);
  return listOfObjects;
};



export const getFoilEfficiencyPerSkuPerDay = async (
  startDate: string,
  endDate: string
) => {
  const foilConsumption = await readGoogleSheet("Machine Performance");
  const formattedData: FoilConsumption[] = formatData(foilConsumption!);

  const filteredUsingDate = _.filter(formattedData, (item) => {
    const itemDate = new Date(item.Date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return itemDate >= start && itemDate <= end;
  });
  const groupedData = _.groupBy(filteredUsingDate, "Date");
  const result = _.mapValues(groupedData, (entries) => {
    const groupedBySku = _.groupBy(entries, 'Sku');
    const skuAverages = _.mapValues(groupedBySku, (skuEntries) => {
      if (skuEntries.length === 1) {
        // If there's only one entry, return the value directly
        return parseFloat(skuEntries[0]['Percentage Of Foil Efficiency']);
      } else {
        // If there are multiple entries, calculate the average
        const totalEfficiency = _.sumBy(skuEntries, (entry) => parseFloat(entry['Percentage Of Foil Efficiency']));
        return totalEfficiency / skuEntries.length;
      }
    });

    return skuAverages;
  });

  return result;
};


export const getFoilEfficiencyPerSku = async (startDate: string, endDate: string) => {
  const foilEfficiencyPerSkuPerDay = await getFoilEfficiencyPerSkuPerDay(startDate, endDate);
  const listOfObjects = _.values(foilEfficiencyPerSkuPerDay);
  const skuEfficiencies : {[key: string]: number[]} = {};
  listOfObjects.forEach((dateData) => {
    Object.entries(dateData).forEach(([sku, efficiency]) => {
      if (!skuEfficiencies[sku]) {
       skuEfficiencies[sku] = [];
      }
      skuEfficiencies[sku].push(efficiency);
    });
  });

  const skuAverages = _.mapValues(skuEfficiencies, (efficiencies) => {
    const total = _.sum(efficiencies);
    return  total / efficiencies.length 
  });

  if (typeof skuAverages !== 'object' || skuAverages === null || Object.keys(skuAverages).length === 0) {
    return [];
  }

  return Object.entries(skuAverages).map(([sku, average]) => ({ sku, average : Math.round(average) }));
}