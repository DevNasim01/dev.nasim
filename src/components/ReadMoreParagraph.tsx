"use client";
import { useState } from "react";
import { useInView } from "react-intersection-observer";

function ReadMoreParagraph({ text, word = 20 }: { text: string, word?: number }) {
  // State to track if the text is expanded or not
  const [isExpanded, setIsExpanded] = useState(false);

  // Hook from react-intersection-observer to observe when the paragraph is in view
  const { ref, inView } = useInView({
    threshold: 0, // Trigger when 10% of the element is in view\
    triggerOnce: false,
  });

  // Collapse text automatically when it goes out of view
  if (!inView && isExpanded) {
    setIsExpanded(false);
  }

  // Split the text into words
  const words = text.split(" ");
  const displayedText = isExpanded ? text : words.slice(0, word).join(" ");

  // Function to handle toggle
  const toggleText = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <p
        ref={ref}
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isExpanded ? "max-h-[1000px]" : "max-h-[50px]"
        }`}
      >
        {displayedText}
        {words.length > word && !isExpanded && "..."}
        {words.length > word && (
          <button onClick={toggleText} className="text-[#273B52] font-semibold ml-1">
            {isExpanded ? " See Less" : " See More"}
          </button>
        )}
      </p>
    </>
  );
}

export default ReadMoreParagraph;
