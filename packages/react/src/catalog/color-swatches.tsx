import { cx } from "../foundations/cx.ts";

export type DeviceColor = {
  name: string;
  /** Any CSS color. */
  swatch: string;
};

export type ColorSwatchesProps = {
  colors: DeviceColor[];
  /** Colors shown before the rest collapse into a count. */
  max?: number;
  className?: string;
};

/** Shows which colors a phone comes in. For choosing a color, use RadioGroup. */
export function ColorSwatches({ colors, max = 5, className }: ColorSwatchesProps) {
  const hidden = colors.length - max;

  return (
    <span className={cx("aster-swatches", className)}>
      <span className="aster-vh">Colors: {colors.map((color) => color.name).join(", ")}</span>
      {colors.slice(0, max).map((color) => (
        <span
          key={color.name}
          aria-hidden="true"
          title={color.name}
          className="aster-swatches__swatch"
          style={{ backgroundColor: color.swatch }}
        />
      ))}
      {hidden > 0 && (
        <span aria-hidden="true" className="aster-swatches__more">
          +{hidden}
        </span>
      )}
    </span>
  );
}
