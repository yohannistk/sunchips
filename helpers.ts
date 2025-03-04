import _ from "lodash";
import { Downtime, Performance } from "./types";
import { isValid, parse } from "date-fns";
import {AMOUNT_OF_BAG_PER_BAILER_FOR_12, AMOUNT_OF_BAG_PER_BAILER_FOR_24, AMOUNT_OF_BAG_PER_BAILER_FOR_76} from "@/constants"

export const calculateBailerNeededPerSku = (sku : "76" | "24" | "12") => {
   if (sku === "76") {
     return (76 * AMOUNT_OF_BAG_PER_BAILER_FOR_76) / 1000
   }
   else if (sku === "24") {
     return (24 * AMOUNT_OF_BAG_PER_BAILER_FOR_24) / 1000
   }
   else {
     return (12 * AMOUNT_OF_BAG_PER_BAILER_FOR_12) / 1000
   }

}



export const fillterLastMonthData = (formattedData: Performance[]) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  // Filter data for the current month
  const lastMonthData = _.filter(formattedData, (item: Performance) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() === lastMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  return lastMonthData;
};

export const fillterThisMonthData = (formattedData: Performance[]) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  // Filter data for the current month
  const currentMonthData = _.filter(formattedData, (item: Performance) => {
    const itemDate = new Date(item.Date);
    return (
      itemDate.getMonth() === currentMonth &&
      itemDate.getFullYear() === currentYear
    );
  });
  return currentMonthData;
};

export const generateDateRange = (startDate: string, endDate: string) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const dateArray = [];
  while (start <= end) {
    dateArray.push(start.toISOString().split("T")[0]);
    start.setDate(start.getDate() + 1);
  }

  return dateArray;
};

export const formatData = (data: string[][]) => {
  const headers = data[0];
  const formattedData = data.slice(1).map((row) => {
    let obj: any = {};
    headers.forEach((header, index) => {
      obj[header] = row[index]
    });
    return obj;
  });
  return formattedData;
};

export const ckeckDate = (date: string) => {
  const parsedDate = parse(date, "yyyy-MM-dd", new Date());
  const isCorrectFormatAndValid = isValid(parsedDate);
  return isCorrectFormatAndValid;
};

export const fillterUsingDate = (
  data: Performance[],
  startDate: string,
  endDate: string
) => {
  const filteredData = _.filter(data, (item: Performance) => {
    const itemDate = new Date(item.Date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return itemDate >= start && itemDate <= end;
  });
  return filteredData;
};


export const sumProperty = (array: any[], propertyName: string) => {
  return array.reduce((sum, entry) => sum + (entry[propertyName] || 0), 0);
};

export const formatNumber = (num: number, decimals: number = 2): number => {
  // Check if the input is a valid number
  if (typeof num !== "number" || isNaN(num)) {
    return NaN;
  }
  // Use toFixed to round the number and convert it to a string
  const formattedString = num.toFixed(decimals);

  // Convert the string back to a number
  return parseFloat(formattedString);
};