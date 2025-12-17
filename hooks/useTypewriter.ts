import { useState, useEffect } from 'react';

export const useTypewriter = (texts: string[], typingSpeedMs = 150, deleteSpeedMs = 50, pauseMs = 2000) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(typingSpeedMs);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % texts.length;
      const fullText = texts[i];

      setDisplayedText(isDeleting 
        ? fullText.substring(0, displayedText.length - 1) 
        : fullText.substring(0, displayedText.length + 1)
      );

      setTypingSpeed(isDeleting ? deleteSpeedMs : typingSpeedMs);

      if (!isDeleting && displayedText === fullText) {
        setTypingSpeed(pauseMs);
        setIsDeleting(true);
      } else if (isDeleting && displayedText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, loopNum, typingSpeed, texts, typingSpeedMs, deleteSpeedMs, pauseMs]);

  return displayedText;
};
