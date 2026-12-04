import { useEffect, useState } from "react";

export default function TypingText({ text }) {
  const [displayText, setDisplayText] =
    useState("");

  useEffect(() => {
    setDisplayText("");

    let i = 0;

    const interval = setInterval(() => {

      setDisplayText(
        text.slice(0, i + 1)
      );

      i++;

      if (i >= text.length) {
        clearInterval(interval);
      }

    }, 15);

    return () =>
      clearInterval(interval);

  }, [text]);

  return <p>{displayText}</p>;
}