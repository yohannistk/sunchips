"use server";

import { readGoogleSheet } from "@/config/google";
import { formatData } from "@/helpers";
import { Performance } from "@/types";
import _ from "lodash";

const getTotalOutput = (formattedData: Performance[]) => {
  const totalOutput = _.sumBy(formattedData, (row) =>
    parseInt(row["Actual Output"])
  );
  return totalOutput;
};
const getTotalOutputForCurrentMonth = (formattedData: Performance[]) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  // Filter data for the current month
  const currentMonthData = _.filter(formattedData, (item: Performance) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() + 1 === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  const totalOutput = _.sumBy(currentMonthData, (row) =>
    parseInt(row["Actual Output"])
  );
  return totalOutput;
};

const getTotalOutputBySku = (formattedData: Performance[]) => {
  const groupedBySku = _.groupBy(formattedData, "Sku");
  const skuOutputs = _.mapValues(groupedBySku, (skuData) => ({
    Sku: skuData[0]["Sku"],
    totalOutput: _.sumBy(skuData, (row) => parseInt(row["Actual Output"])),
  }));
  const listOfObjects = _.values(skuOutputs);
  return listOfObjects;
};

const getTotalOutputBySkuForCurrentMonth = (formattedData: Performance[]) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  // Filter data for the current month
  const currentMonthData = _.filter(formattedData, (item: Performance) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() + 1 === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  const groupedBySku = _.groupBy(currentMonthData, "Sku");
  const skuOutputs = _.mapValues(groupedBySku, (skuData) => ({
    Sku: skuData[0]["Sku"],
    totalOutput: _.sumBy(skuData, (row) => parseInt(row["Actual Output"])),
  }));
  const listOfObjects = _.values(skuOutputs);
  return listOfObjects;
};
const getTotalOutputByFlavor = (formattedData: Performance[]) => {
  const groupedByFlavor = _.groupBy(formattedData, "Flavor");
  const flavorOutputs = _.mapValues(groupedByFlavor, (flavorData) => ({
    flavor: flavorData[0]["Flavor"],
    totalOutput: _.sumBy(flavorData, (row) => parseInt(row["Actual Output"])),
  }));
  const listOfObjects = _.values(flavorOutputs);
  return listOfObjects;
};
const getTotalOutputByFlavorForCurrentMonth = (
  formattedData: Performance[]
) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  // Filter data for the current month
  const currentMonthData = _.filter(formattedData, (item: Performance) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() + 1 === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  const groupedByFlavor = _.groupBy(currentMonthData, "Flavor");
  const flavorOutputs = _.mapValues(groupedByFlavor, (flavorData) => ({
    flavor: flavorData[0]["Flavor"],
    totalOutput: _.sumBy(flavorData, (row) => parseInt(row["Actual Output"])),
  }));
  const listOfObjects = _.values(flavorOutputs);
  return listOfObjects;
};
const getTotalOutputByTeamleader = (formattedData: Performance[]) => {
  const groupedByTeamleader = _.groupBy(formattedData, "Team Leader");
  const teamleaderOutputs = _.mapValues(
    groupedByTeamleader,
    (teamleaderData: Performance[]) => ({
      teamLeader: teamleaderData[0]["Team Leader"],
      totalOutput: _.sumBy(teamleaderData, (row) =>
        parseInt(row["Actual Output"])
      ),
    })
  );
  const listOfObjects = _.values(teamleaderOutputs);
  return listOfObjects;
};
const getTotalOutputByTeamleaderForTheCurrentMonth = (
  formattedData: Performance[]
) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  // Filter data for the current month
  const currentMonthData = _.filter(formattedData, (item: Performance) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() + 1 === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  const groupedByTeamleader = _.groupBy(currentMonthData, "Team Leader");
  const teamleaderOutputs = _.mapValues(
    groupedByTeamleader,
    (teamleaderData: Performance[]) => ({
      teamLeader: teamleaderData[0]["Team Leader"],
      totalOutput: _.sumBy(teamleaderData, (row) =>
        parseInt(row["Actual Output"])
      ),
    })
  );
  const listOfObjects = _.values(teamleaderOutputs);
  return listOfObjects;
};

const getMachineEfficiencyForCurrentMonth = (formattedData: Performance[]) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  const currentMonthData = _.filter(formattedData, (item) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() + 1 === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  const groupedByMachine = _.groupBy(currentMonthData, "Packaging Machine");

  const machineEfficiencies = _.mapValues(groupedByMachine, (machineData) => ({
    machine: machineData[0]["Packaging Machine"],
    totalEfficiency: Number(
      _.meanBy(machineData, (row) =>
        parseInt(row["Machine Efficiency"])
      ).toFixed(1)
    ),
  }));

  return _.values(machineEfficiencies);
};

const outputPerMachineForCurrentMonth = (formattedData: Performance[]) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();
  // Filter data for the current month
  const currentMonthData = _.filter(formattedData, (item: Performance) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() + 1 === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  const groupedByMachine = _.groupBy(currentMonthData, "Packaging Machine");
  const machineOutputs = _.mapValues(groupedByMachine, (machineData) => ({
    machine: machineData[0]["Packaging Machine"],
    totalOutput: _.sumBy(machineData, (row) => parseInt(row["Actual Output"])),
  }));
  const listOfObjects = _.values(machineOutputs);
  return listOfObjects;
};

export const getDashBoardData = async () => {
  const machinePerformance = await readGoogleSheet("Machine Performance");
  const formattedData: Performance[] = formatData(machinePerformance!);
  const totalOutput = getTotalOutput(formattedData);
  const totalOutputForCurrentMonth =
    getTotalOutputForCurrentMonth(formattedData);
  const outputPerMachine = outputPerMachineForCurrentMonth(formattedData);
  const totalOutputByFlavor =
    getTotalOutputByFlavorForCurrentMonth(formattedData);
  const totalOutputByTeamLeader =
    getTotalOutputByTeamleaderForTheCurrentMonth(formattedData);
  const totalOutputBySku = getTotalOutputBySkuForCurrentMonth(formattedData);
  const machineEfficiency = getMachineEfficiencyForCurrentMonth(formattedData);
  return {
    totalOutput,
    outputPerMachine,
    totalOutputForCurrentMonth,
    totalOutputByFlavor,
    totalOutputByTeamLeader,
    totalOutputBySku,
    machineEfficiency,
  };
};
