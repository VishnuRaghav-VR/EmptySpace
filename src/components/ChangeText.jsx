import { useState, useEffect } from "react";
import "../css/Hero.css";

const texts = [
  "Find Your Dream Home.",
  "Buy, Sell & Rent Properties.",
  "Verified Listings Across India.",
  "Your Trusted Real Estate Partner.",
  "Welcome to Empty Space.",
];

function TextChanger() {
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length + 1));

        if (displayText === currentText) {
          setTimeout(() => {
            setIsDeleting(true);
          }, 1000);
        }
      } else {
        setDisplayText(currentText.substring(0, displayText.length - 1));

        if (displayText === "") {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? 30 : 60);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex]);

  return (
    <div className="typing-container">
      <h3>
        {displayText}
        <span className="cursor">|</span>
      </h3>
    </div>
  );
}

export default TextChanger;