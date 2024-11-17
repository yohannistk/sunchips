import { readGoogleSheet } from "@/config/google";
import { formatData, generateDateRange } from "@/helpers";
import { FoilConsumption } from "@/types";
import _ from "lodash";

export const getDailyFoilConsumption = async (
  startDate: string,
  endDate: string
) => {
  const foilConsumption = await readGoogleSheet("Foil Consumption");
  const formattedData: FoilConsumption[] = formatData(foilConsumption!);

  const allDates = generateDateRange(startDate, endDate);
  const filteredUsingDate = _.filter(formattedData, (item) => {
    const itemDate = new Date(item.Date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return itemDate >= start && itemDate <= end;
  });
  const groupedData = _.groupBy(filteredUsingDate, "Date");
  console.log(groupedData);
  const result = _.mapValues(allDates, (date) => {
    const dateGroup = groupedData[date];
    return {
      date: date,
      foilEfficiency: dateGroup
        ? _.meanBy(dateGroup, (row) =>
            parseInt(row["Percentage Of Foil Efficiency"])
          )
        : 0,
    };
  });
  const listOfObjects = _.values(result);
  return listOfObjects;
};
