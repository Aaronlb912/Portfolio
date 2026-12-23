import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export const useTitle = (title) => {
  useEffect(() => {
    document.title = title;
  }, [title]);
};

export const HOME_TITLE = "Aaron Bryant - Front-End and Drupal Developer";

export const useScrollOnNavigate = () => {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  const last = useRef(pathname);
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (type !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
    if (last.current !== pathname && type !== "POP" && !target) {
      const heading = document.querySelector("h1");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    last.current = pathname;
  }, [pathname, hash, type]);
};
