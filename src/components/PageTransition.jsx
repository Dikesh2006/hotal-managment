import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";

const PageTransition = () => {
  const location = useLocation();

  useEffect(() => {
    gsap.fromTo("main", { opacity: 0.94 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
  }, [location.pathname]);

  return null;
};

export default PageTransition;
