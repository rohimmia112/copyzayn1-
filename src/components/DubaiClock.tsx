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
    <div className="mb-16">
      <div className="text-muted text-sm tracking-widest uppercase mb-2">
        Dubai Time
      </div>
      <div className="font-display text-4xl md:text-5xl tracking-tight font-light tabular-nums">
        {formattedTime}
      </div>
    </div>
  );
};

export default DubaiClock;
