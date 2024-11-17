import { readGoogleSheet } from "@/config/google";
import { formatData, generateDateRange } from "@/helpers";
import { Downtime } from "@/types";
import _ from "lodash";

export const getDailyDowntime = async (startDate: string, endDate: string) => {
  const downtime = await readGoogleSheet("Downtime");
  const formattedData: Downtime[] = formatData(downtime!);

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
