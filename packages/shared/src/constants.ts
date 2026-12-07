export const TIME_CONTROLS = ["1+0", "5+0", "10+0"] as const;
export type TimeControl = (typeof TIME_CONTROLS)[number];
