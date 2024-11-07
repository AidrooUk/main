"use client"
import { CardDescription } from "@/components/ui/card";
import { useState } from "react";

export function CardDescriptionComponents({ description }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Truncate description if it exceeds 200 characters
  const truncatedDescription =
    description.length > 200 ? description.slice(0, 200) + "..." : description;

  const toggleDescription = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <p>{isExpanded ? description : truncatedDescription}</p>
      {description.length > 200 && (
        <button onClick={toggleDescription} className="text-blue-500 underline">
          {isExpanded ? "Show Less" : "Read More"}
        </button>
      )}
    </div>
  );
}

export default function YourComponent() {
  const description = `Your job description goes here... But I am planning to improve its UI/UX and
    therefore, I need a Qt expert. I can provide my idea and you can
    implement them. It will be a part-time role for now, but I have lots
    of ideas so it will take more than a few months. Looking forward to
    hearing from you soon.`;

  return <CardDescription description={description} />;
}
