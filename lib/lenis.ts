import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export const setLenisInstance = (instance: Lenis | null) => {
  lenisInstance = instance;
};

export const getLenisInstance = (): Lenis | null => lenisInstance;

export const smoothScrollTo = (
  target: string | HTMLElement | number,
  options?: {
    offset?: number;
    duration?: number;
    easing?: (t: number) => number;
  }
) => {
  const defaultEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));
  const opts = {
    duration: 1.4,
    easing: defaultEasing,
    ...options,
  };

  if (lenisInstance) {
    if (typeof target === "string" && target.startsWith("#")) {
      const id = target.substring(1);
      const el = document.getElementById(id);
      if (el) {
        lenisInstance.scrollTo(el, opts);
      } else {
        lenisInstance.scrollTo(0, opts);
      }
    } else {
      lenisInstance.scrollTo(target, opts);
    }
  } else if (typeof window !== "undefined") {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      const id = target.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }
};
