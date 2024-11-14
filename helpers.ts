import _ from "lodash";
import { Performance } from "./types";
import { isValid, parse } from "date-fns";

export const formatData = (data: string[][]) => {
  const headers = data[0];
  const formattedData = data.slice(1).map((row) => {
    let obj: any = {};
    headers.forEach((header, index) => {
      obj[header] = row[index];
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
  const filteredData = _.filter(data, (item) => {
    const itemDate = new Date(item.Date);
    const start = new Date(startDate);
    const end = new Date(endDate);
    return itemDate >= start && itemDate <= end;
  });
  return filteredData;
};
