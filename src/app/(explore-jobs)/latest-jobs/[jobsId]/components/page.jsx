"use client"
import { useState } from "react";

export function CardDescription({ description }) {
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
