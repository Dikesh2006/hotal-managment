import { useEffect } from "react";
import { gsap } from "gsap";

const useGsapFadeIn = (ref, options = {}) => {
  useEffect(() => {
    if (!ref?.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: options.duration || 0.8, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, [ref, options.duration]);
};

export default useGsapFadeIn;
