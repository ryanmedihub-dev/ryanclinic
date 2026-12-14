// Shared Framer Motion variants for the ClinicRyan homepage.
export const EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT = { once: true, amount: 0.2 };

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay },
  }),
};

export const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const maskReveal = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: (delay = 0) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, ease: EASE, delay },
  }),
};

export const lineGrow = {
  hidden: { scaleX: 0 },
  show: (delay = 0) => ({
    scaleX: 1,
    transition: { duration: 0.9, ease: EASE, delay },
  }),
};
