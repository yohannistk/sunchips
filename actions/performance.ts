"use server";

import { readGoogleSheet } from "@/config/google";
import { Performance } from "@/types";
import {
  fillterLastMonthData,
  fillterThisMonthData,
  fillterUsingDate,
  formatData,
  formatNumber,
  generateDateRange,
} from "@/helpers";
import _ from "lodash";

const getTotalOutput = (formattedData: Performance[]) => {
  const totalOutput = _.sumBy(formattedData, (row) =>
    parseFloat(row["Actual Output"])
  );
  return formatNumber(totalOutput);
};
const getTotalOutputForCurrentMonth = (formattedData: Performance[]) => {
  const currentMonthData = fillterThisMonthData(formattedData);
  const lastMonthData = fillterLastMonthData(formattedData);
  const lastMonthTotalOutput = _.sumBy(lastMonthData, (row) =>
    parseFloat(row["Actual Output"])
  );
  const thisMonthOutput = _.sumBy(currentMonthData, (row) =>
    parseFloat(row["Actual Output"])
  )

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
    totalOutput: _.sumBy(skuData, (row) => parseFloat(row["Actual Output"])),
  }));
  const listOfObjects = _.values(skuOutputs);
  return listOfObjects;
};

const getTotalOutputBySkuForCurrentMonth = (formattedData: Performance[]) => {
  const currentMonthData = fillterThisMonthData(formattedData);

  const groupedBySku = _.groupBy(currentMonthData, "Sku");
  const skuOutputs = _.mapValues(groupedBySku, (skuData) => ({
    Sku: skuData[0]["Sku"],
    totalOutput: _.sumBy(skuData, (row) => parseFloat(row["Actual Output"])),
  }));
  const listOfObjects = _.values(skuOutputs);
  return listOfObjects;
};

const getTotalOutputByFlavor = (formattedData: Performance[]) => {
  const groupedByFlavor = _.groupBy(formattedData, "Flavor");
  const flavorOutputs = _.mapValues(groupedByFlavor, (flavorData) => ({
    flavor: flavorData[0]["Flavor"],
    totalOutput: _.sumBy(flavorData, (row) => parseFloat(row["Actual Output"])),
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
    totalOutput: _.sumBy(flavorData, (row) => parseFloat(row["Actual Output"])),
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
        parseFloat(row["Actual Output"])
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
        parseFloat(row["Actual Output"])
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
    totalEfficiency: formatNumber(
      _.meanBy(machineData, (row) =>
        parseFloat(row["Machine Efficiency"])
      )
    ),
  }));

  return _.values(machineEfficiencies);
};

const outputPerMachineForCurrentMonth = (formattedData: Performance[]) => {
  const currentMonthData = fillterThisMonthData(formattedData);

  const groupedByMachine = _.groupBy(currentMonthData, "Packaging Machine");
  const machineOutputs = _.mapValues(groupedByMachine, (machineData) => ({
    machine: machineData[0]["Packaging Machine"],
    totalOutput: _.sumBy(machineData, (row) => parseFloat(row["Actual Output"])),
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
  const groupedData = _.groupBy(filltered, "Date");
  const result = _.mapValues(allDates, (date) => {
    const dateGroup = groupedData[date];
    return {
      date: date,
      totalActualOutput: dateGroup
        ? _.sumBy(dateGroup, (row) => parseFloat(row["Actual Output"]))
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
        parseFloat(row["Actual Output"])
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
    totalOutput: _.sumBy(machineData, (row) => parseFloat(row["Actual Output"])),
  }));
  const listOfObjects = _.values(machineOutputs);
  return listOfObjects;
};

const getAverageEfficiency = (
  formattedData: Performance[],
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);

  const groupedByMachine = _.groupBy(filltered, "Packaging Machine");

  const machineEfficiencies = _.mapValues(groupedByMachine, (machineData) => ({
    machine: machineData[0]["Packaging Machine"],
    averageEfficiency: formatNumber(
      _.meanBy(machineData, (row) =>
        parseFloat(row["Machine Efficiency"])
      )
    ),
    averageActualEfficiency: formatNumber(
      _.meanBy(machineData, (row) =>
        parseFloat(row["Actual  Efficiency"])
      )
    ),
  }));

  return _.values(machineEfficiencies);
};

const getOutputPerSku = (
  formattedData : any,
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);

  const groupedByMachine = _.groupBy(filltered, "Sku");

  const skuOutputs = _.mapValues(groupedByMachine, (machineData) => ({
    sku: machineData[0]["Sku"] as "76" | "24" | "12" ,
    output: Number(
      _.sumBy(machineData, (row) =>
        parseFloat(row["Actual Output"])
      )
    ),
  }));

  return _.values(skuOutputs);
};


const getAverageGramgiveaway = (
  formattedData: any[],
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);

  
  const totalGramGiveaway = filltered.reduce((sum, item) => {
    return sum + (parseFloat(item['Gram giveaway']) || 0);
  }, 0);
  
  const count = filltered.length;
  
  const average = count > 0 ? totalGramGiveaway / count : 0;
  
  return average;
};


export const getPerformanceData = async (
  startDate: string,
  endDate: string
) => {
  const machinePerformance = await readGoogleSheet("Machine Performance");
  const formattedData: Performance[] = formatData(machinePerformance!);
  const gramGiveAway = getAverageGramgiveaway(formattedData, startDate, endDate)
  const dailyOutput = getDailyOutput(formattedData, startDate, endDate);
  const outPutPerSku = getOutputPerSku(formattedData, startDate, endDate);
  const dailyOutputByTeamleader = getDailyOutputByTeamleader(
    formattedData,
    startDate,
    endDate
  );
  const averageEfficiency = getAverageEfficiency(formattedData, startDate, endDate);
  const dailyOutputByMachine = getDailyOutputByMachine(
    formattedData,
    startDate,
    endDate
  );

  return {
    dailyOutput,
    gramGiveAway,
    dailyOutputByTeamleader,
    averageEfficiency,
    dailyOutputByMachine,
    outPutPerSku
  };
};


