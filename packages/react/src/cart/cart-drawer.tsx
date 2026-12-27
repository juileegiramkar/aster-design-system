"use client";

import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { Button } from "../foundations/button.tsx";
import { Icon } from "../foundations/icon.tsx";
import { Price } from "../pricing/price.tsx";
import { QuantityStepper } from "./quantity-stepper.tsx";

export type CartLine = {
  id: string;
  name: string;
  /** Options that were picked, e.g. "256 GB, Midnight". */
  detail?: string;
  /** Picture with an empty `alt`. */
  image?: ReactNode;
  todayCents?: number;
  monthlyCents?: number;
  promo?: ReactNode;
  /** Set for items that can be bought more than once, such as accessories. */
  quantity?: number;
};

export type CartDrawerProps = {
  open: boolean;
  /** Called when the visitor closes the drawer: the button, Escape or a click outside. */
  onClose: () => void;
  lines: CartLine[];
  onRemove: (line: CartLine) => void;
  onQuantityChange?: (line: CartLine, quantity: number) => void;
  /** Stays in view under the lines: usually an OrderSummary with a checkout button. */
  footer?: ReactNode;
  /** Shown instead of the lines when there are none. */
  empty?: ReactNode;
  title?: string;
  className?: string;
};

/** Shows the cart over the current page, so shoppers can check it and carry on. */
export function CartDrawer({
  open,
  onClose,
  lines,
  onRemove,
  onQuantityChange,
  footer,
  empty = "Your cart is empty.",
  title = "Your cart",
  className,
}: CartDrawerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pressStartedOutside = useRef(false);
  const headingId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (open && !element?.open) element?.showModal();
    if (!open && element?.open) element.close();
  }, [open]);

  // The pressed button disappears with its line, so focus needs a new place to be.
  const [removing, setRemoving] = useState<CartLine | null>(null);
  const removed = removing && !lines.some((line) => line.id === removing.id) ? removing : null;
  useEffect(() => {
    if (removed) heading.current?.focus();
  }, [removed]);

  const isBackdrop = (event: MouseEvent) => event.target === dialog.current;

  return (
    // The handlers only add "click outside to close"; keyboards have Escape and the close button.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialog}
      aria-labelledby={headingId}
      onClose={() => open && onClose()}
      onMouseDown={(event) => (pressStartedOutside.current = isBackdrop(event))}
      onClick={(event) => isBackdrop(event) && pressStartedOutside.current && onClose()}
      className={cx("aster-cart-drawer", className)}
    >
      <div className="aster-cart-drawer__panel">
        <header className="aster-cart-drawer__header">
          <h2 id={headingId} ref={heading} tabIndex={-1} className="aster-cart-drawer__title">
            {title}
            {lines.length > 0 && (
              <span className="aster-cart-drawer__count">
                {" "}
                ({lines.length}
                <span className="aster-vh"> {lines.length === 1 ? "item" : "items"}</span>)
              </span>
            )}
          </h2>
          <button type="button" onClick={onClose} className="aster-cart-drawer__close">
            <Icon name="close" />
            <span className="aster-vh">Close cart</span>
          </button>
        </header>

        <p role="status" className="aster-vh">
          {removed && `${removed.name} removed from your cart.`}
        </p>

        {lines.length === 0 ? (
          <div className="aster-cart-drawer__empty">{empty}</div>
        ) : (
          <ul role="list" aria-label="Items" className="aster-cart-drawer__lines">
            {lines.map((line) => (
              <li key={line.id} className="aster-cart-line">
                {line.image && <div className="aster-cart-line__media">{line.image}</div>}
                <div className="aster-cart-line__body">
                  <h3 className="aster-cart-line__name">{line.name}</h3>
                  {line.detail && <p className="aster-cart-line__detail">{line.detail}</p>}
                  {line.promo && <div className="aster-cart-line__promo">{line.promo}</div>}
                  <div className="aster-cart-line__controls">
                    {line.quantity !== undefined && onQuantityChange && (
                      <QuantityStepper
                        label={line.name}
                        value={line.quantity}
                        onValueChange={(quantity) => onQuantityChange(line, quantity)}
                      />
                    )}
                    <Button
                      variant="quiet"
                      size="sm"
                      onClick={() => {
                        setRemoving(line);
                        onRemove(line);
                      }}
                    >
                      Remove<span className="aster-vh"> {line.name}</span>
                    </Button>
                  </div>
                </div>
                <div className="aster-cart-line__prices">
                  {line.todayCents !== undefined && <Price cents={line.todayCents} size="sm" note="today" />}
                  {line.monthlyCents !== undefined && (
                    <Price cents={line.monthlyCents} per="month" size="sm" />
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        {footer && lines.length > 0 && <footer className="aster-cart-drawer__footer">{footer}</footer>}
      </div>
    </dialog>
  );
}
