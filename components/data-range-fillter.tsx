"use client";

import React from "react";
import { CalendarDateRangePicker } from "./ui/date-range-picker";
import { Button } from "./ui/button";
import { DateRange } from "react-day-picker";
import { addDays, format } from "date-fns";
import { useRouter } from "next/navigation";

const DateRangeFillter = () => {
  const router = useRouter();
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 7),
  });
  return (
    <div className="flex items-center gap-3">
      <CalendarDateRangePicker date={date} setDate={setDate} />
      <Button
        onClick={() => {
          router.push(
            `?startDate=${format(date!.from!, "yyyy-MM-dd")}&endDate=${format(
              date!.to!,
              "yyyy-MM-dd"
            )}`
          );
        }}
      >
        Search
      </Button>
    </div>
  );
};

export default DateRangeFillter;
