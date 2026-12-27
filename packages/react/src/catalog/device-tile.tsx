import type { ElementType, ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { Price, type PriceProps } from "../pricing/price.tsx";
import { formatPrice } from "../pricing/format-price.ts";
import { ColorSwatches, type DeviceColor } from "./color-swatches.tsx";

export type DeviceTileProps = {
  brand: string;
  name: string;
  href: string;
  /** Router link to use instead of `<a>`, e.g. Next.js `Link`. */
  linkAs?: ElementType;
  /** Picture of the phone with an empty `alt`: the name is right below it. */
  image: ReactNode;
  /** Full price of the phone. */
  price: Omit<PriceProps, "per" | "size" | "note" | "className">;
  /** Monthly installments, when offered. */
  installment?: { cents: number; months: number };
  /** Two to four short facts, e.g. "256 GB". */
  specs?: string[];
  colors?: DeviceColor[];
  promo?: ReactNode;
  outOfStock?: boolean;
  headingLevel?: 2 | 3 | 4;
  className?: string;
};

/** Presents one phone in a listing. The whole tile is a link to the phone's page. */
export function DeviceTile({
  brand,
  name,
  href,
  linkAs: Link = "a",
  image,
  price,
  installment,
  specs = [],
  colors = [],
  promo,
  outOfStock = false,
  headingLevel = 3,
  className,
}: DeviceTileProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <article className={cx("aster-device-tile", className)} data-out-of-stock={outOfStock || undefined}>
      <div className="aster-device-tile__media">
        {image}
        {promo && !outOfStock && <div className="aster-device-tile__promo">{promo}</div>}
      </div>
      <p className="aster-device-tile__brand">{brand}</p>
      <Heading className="aster-device-tile__name">
        <Link href={href} className="aster-device-tile__link">
          {name}
        </Link>
      </Heading>
      {specs.length > 0 && (
        <ul role="list" aria-label="Key specs" className="aster-device-tile__specs">
          {specs.map((spec) => (
            <li key={spec} className="aster-device-tile__spec">
              {spec}
            </li>
          ))}
        </ul>
      )}
      {colors.length > 0 && <ColorSwatches colors={colors} />}
      <div className="aster-device-tile__price">
        {outOfStock ? (
          <p className="aster-device-tile__stock">Out of stock</p>
        ) : (
          <Price
            {...price}
            note={
              installment && `or ${formatPrice(installment.cents, price)}/mo for ${installment.months} months`
            }
          />
        )}
      </div>
    </article>
  );
}

/** Holds a tile's place while phones load, so the page does not jump. */
export function DeviceTileSkeleton({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cx("aster-device-tile", className)} data-skeleton>
      <div className="aster-device-tile__media" />
      <span className="aster-device-tile__bone" data-width="short" />
      <span className="aster-device-tile__bone" />
      <span className="aster-device-tile__bone" data-width="short" />
    </div>
  );
}
