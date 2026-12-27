import { Button, CartDrawer, OrderSummary, ThemeToggle } from "@aster/react";
import { itemName, totals, useCart } from "./cart.tsx";
import { PhoneArt } from "./phone-art.tsx";
import { CheckoutPage, ConfirmedPage } from "./pages/checkout.tsx";
import { HomePage } from "./pages/home.tsx";
import { PhonePage, PhonesPage } from "./pages/phones.tsx";
import { PlansPage } from "./pages/plans.tsx";
import { Link, navigate, usePath } from "./router.tsx";

function Page({ path }: { path: string }) {
  if (path === "/") return <HomePage />;
  if (path === "/phones") return <PhonesPage />;
  if (path.startsWith("/phones/")) return <PhonePage key={path} slug={path.slice("/phones/".length)} />;
  if (path === "/plans") return <PlansPage />;
  if (path === "/checkout") return <CheckoutPage />;
  if (path === "/order-confirmed") return <ConfirmedPage />;
  return <NotFound />;
}

export function NotFound() {
  return (
    <div className="stack">
      <title>Page not found · Aster Mobile</title>
      <h1>We can’t find that page</h1>
      <p>It may have moved, or the phone is no longer sold.</p>
      <div>
        <Button as={Link} href="/phones">
          See all phones
        </Button>
      </div>
    </div>
  );
}

export function App() {
  const path = usePath();
  const cart = useCart();
  const { rows, savingsCents } = totals(cart.items);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-header__inner">
          <Link href="/" className="logo">
            <img src="/favicon.svg" alt="" width="28" height="28" />
            <span>Aster Mobile</span>
          </Link>
          <nav aria-label="Main" className="site-nav">
            {["Phones", "Plans"].map((name) => {
              const href = `/${name.toLowerCase()}`;
              return (
                <Link key={name} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
                  {name}
                </Link>
              );
            })}
          </nav>
          <Button variant="secondary" size="sm" icon="cart" onClick={() => cart.setOpen(true)}>
            Cart{cart.items.length > 0 && ` (${cart.items.length})`}
          </Button>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="page">
        <Page path={path} />
      </main>

      <footer className="site-footer">
        <p>Aster Mobile is a fictional carrier. Nothing here is for sale.</p>
        <ThemeToggle />
      </footer>

      <CartDrawer
        open={cart.isOpen}
        onClose={() => cart.setOpen(false)}
        onRemove={(line) => cart.remove(line.id)}
        lines={cart.items.map((item) => ({
          id: item.id,
          name: itemName(item),
          detail: item.phone && [item.color, item.plan?.name ?? "No plan"].join(", "),
          image: (
            <PhoneArt
              color={item.phone?.colors.find((color) => color.name === item.color)?.swatch ?? "#6a55f0"}
            />
          ),
          todayCents: item.phone?.priceCents,
          monthlyCents: item.plan?.monthlyCents,
        }))}
        empty={
          <>
            <p>Your cart is empty.</p>
            <Button
              variant="secondary"
              onClick={() => {
                cart.setOpen(false);
                navigate("/phones");
              }}
            >
              See phones
            </Button>
          </>
        }
        footer={
          <OrderSummary rows={rows} savingsCents={savingsCents} note="Taxes and fees are not included.">
            <Button
              block
              onClick={() => {
                cart.setOpen(false);
                navigate("/checkout");
              }}
            >
              Check out
            </Button>
          </OrderSummary>
        }
      />
    </>
  );
}
