import _ from "lodash";
import { Performance } from "./types";

export const formatPerfomanceDataData = (data: any[][]) => {
  const headers = data[0];
  const formattedData = data.slice(1).map((row) => {
    let obj: any = {};
    headers.forEach((header, index) => {
      obj[header] = row[index];
    });
    return obj;
  });
};

export const fillterUsingDate = (
  data: Performance[],
  startDate: string,
  endDate: string
) => {
  const filteredData = _.filter(data, (item) => {
    const itemDate = new Date(item.date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return itemDate >= start && itemDate <= end;
  });
  return filteredData;
};
