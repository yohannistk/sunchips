import DateRangeFillter from "@/components/data-range-fillter";
import { ckeckDate } from "@/helpers";
import React from "react";

const Performance = async ({
  searchParams: { endDate, startDate },
}: {
  searchParams: { startDate: string; endDate: string };
}) => {
  if (!startDate || !endDate) {
    return (
      <div className="flex flex-col gap-5">
        <DateRangeFillter />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Please select a date fillter</p>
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
        <div className="mt-10">
          <p className="text-muted-foreground">
            Downtime data from {startDate} upto {endDate}
          </p>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-7"></div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
