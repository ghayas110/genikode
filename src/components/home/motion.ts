/** Shared motion settings for the homepage sections. */
export const ease = [0.16, 1, 0.3, 1] as const;
export const spring = { type: "spring", stiffness: 150, damping: 20, mass: 0.6 } as const;
export const inView = { once: true, amount: 0.3 } as const;
