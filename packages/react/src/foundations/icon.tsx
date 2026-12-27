import { cx } from "./cx.ts";

const paths = {
  alert: "M12 8v5m0 3.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  cart: "M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2M10 20.5v.01M17 20.5v.01",
  chevron: "m7 10 5 5 5-5",
  check: "m5 12.5 4.5 4.5L19 7.5",
  close: "m6 6 12 12M18 6 6 18",
  minus: "M6 12h12",
  plus: "M6 12h12M12 6v12",
  tag: "M4 12.2V5a1 1 0 0 1 1-1h7.2a2 2 0 0 1 1.4.6l6 6a2 2 0 0 1 0 2.8l-6.2 6.2a2 2 0 0 1-2.8 0l-6-6a2 2 0 0 1-.6-1.4ZM8.5 8.5v.01",
  clock: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
} as const;

export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

export type IconProps = {
  name: IconName;
  className?: string;
};

/** A 24px line icon that takes the color of the text around it. */
export function Icon({ name, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cx("aster-icon", className)}>
      <path d={paths[name]} />
    </svg>
  );
}
