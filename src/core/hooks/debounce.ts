// Based on: https://medium.com/swlh/using-a-debounced-callback-in-react-ade57d31ca6b
import { useCallback, useRef } from "react";

export const useDebounce = (callback: Function, delay: number = 250) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  return useCallback(() => {
    const later = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      callback();
    };

    timeoutRef.current = setTimeout(later, delay);
  }, [callback, delay]);
};
