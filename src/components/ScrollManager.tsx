import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { scrollToElement } from "@/lib/motion";

/** Scrolls to #sections, and to the top of each newly opened page. */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    if (!hash) {
      if (navigation !== "POP") window.scrollTo(0, 0);
      return;
    }
    // Wait a frame so a page that has just mounted has its final layout.
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      scrollToElement(target);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigation]);

  return null;
};

export default ScrollManager;
