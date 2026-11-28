import { useEffect, useState } from 'react';

export function useTypewriter(text: string, speed = 55, startDelay = 0) {
  const [count, setCount] = useState(0);
  const [renderedText, setRenderedText] = useState(text);

  // Reset the animation synchronously when the text changes, instead of
  // clearing state inside an effect (which triggers cascading renders).
  if (renderedText !== text) {
    setRenderedText(text);
    setCount(0);
  }

  const displayed = text.slice(0, count);
  const done = count >= text.length;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    const timeout = setTimeout(() => {
      let i = 0;
      interval = setInterval(() => {
        i++;
        setCount(i);
        if (i >= text.length) {
          clearInterval(interval);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}
