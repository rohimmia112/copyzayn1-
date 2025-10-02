import { useEffect, useState } from "react";

const VisitorCounter = () => {
  const [visitorNumber, setVisitorNumber] = useState<number>(0);

  useEffect(() => {
    // Get current count from localStorage
    const stored = localStorage.getItem("visitorCount");
    let count = stored ? parseInt(stored) : Math.floor(Math.random() * 10000) + 5000;
    
    // Increment
    count += 1;
    
    // Save back
    localStorage.setItem("visitorCount", count.toString());
    setVisitorNumber(count);
  }, []);

  return (
    <div className="text-center py-6">
      <p className="text-secondary text-sm tracking-wide">
        You are visitor #{visitorNumber.toLocaleString()}
      </p>
    </div>
  );
};

export default VisitorCounter;
