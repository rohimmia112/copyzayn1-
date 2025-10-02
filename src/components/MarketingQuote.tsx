import { useState, useEffect } from "react";

const marketingQuotes = [
  "Content is fire. Social media is gasoline.",
  "Marketing is no longer about the stuff you make, but the stories you tell.",
  "The best marketing doesn't feel like marketing.",
  "Don't build links. Build relationships.",
  "Make the customer the hero of your story.",
  "Good marketing makes the company look smart. Great marketing makes the customer feel smart.",
  "Engagement is the new form letter.",
  "Focus on being authentic, not perfect.",
  "Marketing is a contest for people's attention.",
  "Your brand is a story unfolding across all customer touchpoints.",
  "People don't buy products, they buy better versions of themselves.",
  "The currency of the new economy is attention.",
  "Stop selling. Start helping.",
  "Brand is just a perception, and perception will match reality over time.",
  "Marketing without data is like driving with your eyes closed.",
];

const MarketingQuote = () => {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomQuote = marketingQuotes[Math.floor(Math.random() * marketingQuotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="backdrop-blur-md bg-accent/30 border border-border px-8 py-6 mb-12">
      <p className="text-secondary text-sm tracking-wide italic">"{quote}"</p>
    </div>
  );
};

export default MarketingQuote;
