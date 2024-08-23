import { useState } from "react";

function ReadMoreParagraph({ text, word = 20 } : { text: string, word?: number }) {
  // State to track if the text is expanded or not
  const [isExpanded, setIsExpanded] = useState(false);

  // Function to handle toggle
  const toggleText = () => {
    setIsExpanded(!isExpanded);
  };

  // Split the text into words
  const words = text.split(" ");
  const displayedText = isExpanded ? text : words.slice(0, word).join(" ");

  return (
    <>
      <p>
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
