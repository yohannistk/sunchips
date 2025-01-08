"use server";

import { readGoogleSheet } from "@/config/google";
import { Performance } from "@/types";
import {
  fillterLastMonthData,
  fillterThisMonthData,
  fillterUsingDate,
  formatData,
  generateDateRange,
} from "@/helpers";
import _ from "lodash";

const getTotalOutput = (formattedData: Performance[]) => {
  const totalOutput = _.sumBy(formattedData, (row) =>
    parseInt(row["Actual Output"])
  );
  return totalOutput;
};
const getTotalOutputForCurrentMonth = (formattedData: Performance[]) => {
  const currentMonthData = fillterThisMonthData(formattedData);
  const lastMonthData = fillterLastMonthData(formattedData);
  const lastMonthTotalOutput = _.sumBy(lastMonthData, (row) =>
    parseInt(row["Actual Output"])
  );
  const thisMonthOutput = _.sumBy(currentMonthData, (row) =>
    parseInt(row["Actual Output"])
  );
  console.log(lastMonthTotalOutput);
  console.log(thisMonthOutput);
  const percentageChange =
    lastMonthTotalOutput !== 0
      ? ((thisMonthOutput - lastMonthTotalOutput) / lastMonthTotalOutput) * 100
      : 100;
  return { thisMonthOutput, percentageChange };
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
  const currentMonthData = fillterThisMonthData(formattedData);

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
  const currentMonthData = fillterThisMonthData(formattedData);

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
  const currentMonthData = fillterThisMonthData(formattedData);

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
  const currentMonthData = fillterThisMonthData(formattedData);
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
  const currentMonthData = fillterThisMonthData(formattedData);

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

const getDailyOutput = (
  formattedData: Performance[],
  startDate: string,
  endDate: string
) => {
  const allDates = generateDateRange(startDate, endDate);
  const filltered = fillterUsingDate(formattedData, startDate, endDate);
  console.log("filltered", filltered);
  const groupedData = _.groupBy(filltered, "Date");
  const result = _.mapValues(allDates, (date) => {
    const dateGroup = groupedData[date];
    return {
      date: date,
      totalActualOutput: dateGroup
        ? _.sumBy(dateGroup, (row) => parseInt(row["Actual Output"]))
        : 0,
    };
  });
  const listOfObjects = _.values(result);
  return listOfObjects;
};

const getDailyOutputByTeamleader = (
  formattedData: Performance[],
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);
  const groupedByTeamleader = _.groupBy(filltered, "Team Leader");
  const teamleaderOutputs = _.mapValues(
    groupedByTeamleader,
    (teamleaderData) => ({
      teamLeader: teamleaderData[0]["Team Leader"],
      totalOutput: _.sumBy(teamleaderData, (row) =>
        parseInt(row["Actual Output"])
      ),
    })
  );
  const listOfObjects = _.values(teamleaderOutputs);
  return listOfObjects;
};
const getDailyOutputByMachine = (
  formattedData: Performance[],
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);
  const groupedByMachine = _.groupBy(filltered, "Packaging Machine");
  const machineOutputs = _.mapValues(groupedByMachine, (machineData) => ({
    machine: machineData[0]["Packaging Machine"],
    totalOutput: _.sumBy(machineData, (row) => parseInt(row["Actual Output"])),
  }));
  const listOfObjects = _.values(machineOutputs);
  return listOfObjects;
};

const getDailyEfficiency = (
  formattedData: Performance[],
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);

  const groupedByMachine = _.groupBy(filltered, "Packaging Machine");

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

export const getPerformanceData = async (
  startDate: string,
  endDate: string
) => {
  const machinePerformance = await readGoogleSheet("Machine Performance");
  const formattedData: Performance[] = formatData(machinePerformance!);
  const dailyOutput = getDailyOutput(formattedData, startDate, endDate);
  const dailyOutputByTeamleader = getDailyOutputByTeamleader(
    formattedData,
    startDate,
    endDate
  );
  const dailyEfficiency = getDailyEfficiency(formattedData, startDate, endDate);
  const dailyOutputByMachine = getDailyOutputByMachine(
    formattedData,
    startDate,
    endDate
  );

  return {
    dailyOutput,
    dailyOutputByTeamleader,
    dailyEfficiency,
    dailyOutputByMachine,
  };
};
