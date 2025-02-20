import { readGoogleSheet } from "@/config/google";
import { fillterUsingDate, formatData, generateDateRange } from "@/helpers";
import { FoilConsumption } from "@/types";
import _ from "lodash";

export const getFoilEfficiencyPerDay = async (
  formattedData : any,
  startDate: string,
  endDate: string
) => {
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
        ? Number(_.meanBy(dateGroup, (row) => parseFloat(row["Percentage Of Foil Efficiency"]))).toFixed(2): 0,
    };
  });
  const listOfObjects = _.values(result);
  return listOfObjects;
};



export const getFoilEfficiencyPerSkuPerDay = async (
  formattedData : any,
  startDate: string,
  endDate: string
) => {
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


export const getFoilEfficiencyPerSku = async (data : any, startDate: string, endDate: string) => {
  const foilEfficiencyPerSkuPerDay = await getFoilEfficiencyPerSkuPerDay(data!, startDate, endDate);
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

  return Object.entries(skuAverages).map(([sku, average]) => ({ sku, average : average.toFixed(2) }));
}


export const getFoilData = async (startDate: string, endDate: string) => {
  const data = await readGoogleSheet("Machine Performance");
  const formattedData = formatData(data!);

  const foilEfficiencyPerSku = await getFoilEfficiencyPerSku(formattedData!, startDate, endDate);
  const foilEfficiencyPerDay = await getFoilEfficiencyPerDay(formattedData!, startDate, endDate);
  const efficiencyPerMachine = await getEfficiencyPerMachine(formattedData!, startDate, endDate);
  return {foilEfficiencyPerSku, foilEfficiencyPerDay, efficiencyPerMachine}
}

const getEfficiencyPerMachine = async (
  formattedData : any,
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);

  const groupedByMachine = _.groupBy(filltered, "Packaging Machine");

  const machineEfficiencies = _.mapValues(groupedByMachine, (machineData) => ({
    machine: machineData[0]["Packaging Machine"],
    averageEfficiency: Number(
      _.meanBy(machineData, (row) =>
        parseFloat(row["Percentage Of Foil Efficiency"])
      ).toFixed(2)
    ),
  }));

  return _.values(machineEfficiencies);
};