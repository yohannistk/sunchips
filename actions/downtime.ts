import { readGoogleSheet } from "@/config/google";
import { fillterUsingDate, formatData, generateDateRange } from "@/helpers";
import { Downtime } from "@/types";
import _ from "lodash";


export const getTotalDowntimeByDowntimeType = (formattedData : Downtime[],startDate: string, endDate: string) => {
  const filteredUsingDate = _.filter(formattedData, (item) => {
    const itemDate = new Date(item.Date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return itemDate >= start && itemDate <= end;
  });
  const groupedData = _.groupBy(filteredUsingDate, "Downtime Type");
  const result = [
    {
      type: "Scheduled",
      totalDowntime: _.sumBy(groupedData["Scheduled"] || [], (row) =>
        parseFloat(row["Duration"])
      ),
    },
    {
      type: "UnScheduled",
      totalDowntime: _.sumBy(groupedData["UnScheduled"] || [], (row) =>
        parseFloat(row["Duration"])
      ),
    },
  ];

  return result;
};

export const getDailyDowntime = (formattedData : Downtime[],startDate: string, endDate: string) => {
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
      totalDowntime: dateGroup
        ? _.sumBy(dateGroup, (row) => parseInt(row["Duration"]))
        : 0,
    };
  });
  const listOfObjects = _.values(result);
  return listOfObjects;
};






const getDowntimePerMachine = (
  formattedData : any,
  startDate: string,
  endDate: string
) => {
  const filltered = fillterUsingDate(formattedData, startDate, endDate);

  const groupedByMachine = _.groupBy(filltered, "Packaging Machine");
  const downtimeOutput = _.mapValues(groupedByMachine, (downtimeData : Downtime[]) => ({
    machine: downtimeData[0]["Packaging Machine"],
    downtime: _.sumBy(downtimeData, (row) => parseFloat(row["Duration"])),
  }));
 

  return _.values(downtimeOutput);
};

export const getDowntimeData = async (startDate: string, endDate: string) => {
  const downtime = await readGoogleSheet("Downtime");
  const formattedData: Downtime[] = formatData(downtime!);
  const dailyDowntime = getDailyDowntime(formattedData, startDate, endDate)
  const downtimePerMachine : any = getDowntimePerMachine(formattedData, startDate, endDate)
  const downtimeByType = getTotalDowntimeByDowntimeType(formattedData, startDate, endDate)
  return { dailyDowntime , downtimePerMachine, downtimeByType}
}

