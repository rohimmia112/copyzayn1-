import { useEffect, useState } from "react";
import { format } from "date-fns";
import { toZonedTime } from "date-fns-tz";

const DubaiClock = () => {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const dubaiTime = toZonedTime(time, "Asia/Dubai");
  const formattedTime = format(dubaiTime, "HH:mm:ss");

  return (
    <div className="backdrop-blur-md bg-accent/30 border border-border px-6 py-3 text-sm flex-1">
      <span className="text-secondary">Dubai: </span>
      <span className="text-primary font-medium tabular-nums">{formattedTime}</span>
    </div>
  );
};

export default DubaiClock;
