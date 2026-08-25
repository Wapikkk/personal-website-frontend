"use client";
import { useState, useEffect } from 'react';

export function useTypingEffect(fullText: string, speed: number = 100) {
  const [text, setText] = useState("");

  useEffect(() => {
    let currentIndex = 0;
    let typingInterval: NodeJS.Timeout;
    let delayTimeout: NodeJS.Timeout;

    const startTyping = () => {
      typingInterval = setInterval(() => {
        if (currentIndex <= fullText.length) {
          setText(fullText.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          delayTimeout = setTimeout(() => {
            currentIndex = 0;
            setText(""); 
            startTyping();
          }, 10000);
        }
      }, speed);
    };

    startTyping();

    return () => {
      clearInterval(typingInterval);
      clearTimeout(delayTimeout);
    };
  }, [fullText, speed]);

  return text;
}