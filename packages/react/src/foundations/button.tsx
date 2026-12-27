import type { ComponentProps, ElementType, MouseEvent } from "react";
import { cx } from "./cx.ts";
import { Icon, type IconName } from "./icon.tsx";

type OwnProps<E extends ElementType> = {
  /** Element or router link to render, e.g. `as={Link} href="/plans"`. */
  as?: E;
  /** `primary` is for the one main action in a view. */
  variant?: "primary" | "secondary" | "quiet";
  size?: "md" | "sm";
  /** Fills the width of its container. */
  block?: boolean;
  icon?: IconName;
  /** Ignores presses while work is in progress. Focus stays on the button. */
  busy?: boolean;
};

export type ButtonProps<E extends ElementType = "button"> = OwnProps<E> &
  Omit<ComponentProps<E>, keyof OwnProps<E>>;

/** Starts an action, or leads to a page when rendered as a link. */
export function Button<E extends ElementType = "button">({
  as,
  variant = "primary",
  size = "md",
  block = false,
  icon,
  busy = false,
  className,
  children,
  ...rest
}: ButtonProps<E>) {
  const Element: ElementType = as ?? "button";
  const busyProps = busy
    ? { "aria-disabled": true, onClick: (event: MouseEvent) => event.preventDefault() }
    : undefined;

  return (
    <Element
      {...(Element === "button" ? { type: "button" } : undefined)}
      {...rest}
      {...busyProps}
      className={cx("aster-button", className)}
      data-variant={variant}
      data-size={size}
      data-block={block || undefined}
    >
      {icon && <Icon name={icon} />}
      {children}
    </Element>
  );
}
