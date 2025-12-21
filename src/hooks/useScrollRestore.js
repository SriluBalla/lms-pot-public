// src/hook/useScrollRestore.js
import { useEffect, useLayoutEffect } from "react";

/**
 * Custom hook to save and restore scroll position on a page refresh.
 * It uses sessionStorage to store the scroll position, which is cleared when
 * the browser tab or window is closed.
 *
 * @param {string} key - A unique key to identify the scroll position for the current page.
 * This is typically the window.location.pathname.
 */
export const useScrollRestore = (key) => {
  const pageKey = `scroll-pos-${key}`;

  useLayoutEffect(() => {
    const savedPosition = sessionStorage.getItem(pageKey);
    if (savedPosition && !isNaN(parseInt(savedPosition, 10))) {
     
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedPosition, 10));
      }, 50); 
    }
  }, [pageKey]);

  
  useEffect(() => {
    const saveScrollPosition = () => {
      sessionStorage.setItem(pageKey, window.scrollY);
    };

    window.addEventListener("beforeunload", saveScrollPosition);
    window.addEventListener("pagehide", saveScrollPosition);

    return () => {
      window.removeEventListener("beforeunload", saveScrollPosition);
      window.removeEventListener("pagehide", saveScrollPosition);
    };
  }, [pageKey]);
};
