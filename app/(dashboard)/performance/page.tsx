import DateRangeFillter from "@/components/data-range-fillter";
import { Button } from "@/components/ui/button";
import { CalendarDateRangePicker } from "@/components/ui/date-range-picker";
import { ckeckDate } from "@/helpers";
import React from "react";

const Performance = ({
  searchParams: { endDate, startDate },
}: {
  searchParams: { startDate: string; endDate: string };
}) => {
  if (!startDate || !endDate) {
    return (
      <div>
        <div className="">
          <DateRangeFillter />
        </div>
      </div>
    );
  }
  const isStartDateValid = ckeckDate(startDate);
  const isEndDateValid = ckeckDate(endDate);
  if (!isStartDateValid || !isEndDateValid) {
    return (
      <div>
        <div className="">
          <DateRangeFillter />
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="">
        <DateRangeFillter />
        {startDate} {endDate}
      </div>
    </div>
  );
};

export default Performance;
