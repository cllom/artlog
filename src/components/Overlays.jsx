import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Artwork } from "../art";
import { useShop } from "../context";
import { collections, countries, getCollection, getPrint, prints, shippingFor } from "../data";

export default function Overlays() {
  return (
    <>
      <SearchModal />
      <BagDrawer />
    </>
  );
}

export function HelpPanel() {
  const { helpOpen, setHelpOpen } = useShop();
  useEffect(() => {
    if (!helpOpen) return undefined;
    const close = (event) => {
      if (!event.target.closest(".help-panel") && !event.target.closest(".help-wrap")) {
        setHelpOpen(false);
      }
    };
    window.addEventListener("pointerdown", close);
    return () => window.removeEventListener("pointerdown", close);
  }, [helpOpen, setHelpOpen]);
  if (!helpOpen) return null;
  return (
    <div className="help-panel" role="dialog" aria-label="Help">
      <p className="help-kicker">Need help?</p>
      <a href="mailto:support@artlog.studio">support@artlog.studio</a>
      <p className="muted">Put your order number in the email if you have one.</p>
      <ul>
        <li>
          <Link to="/shipping" onClick={() => setHelpOpen(false)}>
            <strong>Orders & delivery</strong>
            <span>Tracking, delivery, changing an order</span>
          </Link>
        </li>
        <li>
          <Link to="/shipping#returns" onClick={() => setHelpOpen(false)}>
            <strong>Returns & damage</strong>
            <span>Something arrived damaged, or not as expected</span>
          </Link>
        </li>
        <li>
          <Link to="/shipping#papers" onClick={() => setHelpOpen(false)}>
            <strong>Prints & products</strong>
            <span>Sizes, framing, paper, and editions</span>
          </Link>
        </li>
        <li>
          <a href="mailto:studio@artlog.studio?subject=Studio%20inquiry">
            <strong>Studio inquiries</strong>
            <span>Commissions, licensing, working together</span>
          </a>
        </li>
      </ul>
    </div>
  );
}

function SearchModal() {
  const { searchOpen, setSearchOpen } = useShop();
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (searchOpen) setQuery("");
  }, [searchOpen]);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        collections: collections.slice(0, 5),
        prints: prints.slice(0, 6),
      };
    }
    return {
      collections: collections.filter((item) => `${item.title} ${item.line}`.toLowerCase().includes(q)),
      prints: prints.filter((item) => {
        const collection = getCollection(item.collection);
        return `${item.title} ${item.text} ${collection.title}`.toLowerCase().includes(q);
      }),
    };
  }, [query]);
  if (!searchOpen) return null;
  return (
    <div className="modal" onClick={() => setSearchOpen(false)}>
      <div
        className="search-modal"
        role="dialog"
        aria-label="Search the shop, collections and portfolio"
        onClick={(event) => event.stopPropagation()}
      >
        <label>
          <span className="sr-only">Search</span>
          <input
            autoFocus
            value={query}
            placeholder="Search the shop, collections and portfolio"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="search-results">
          <p>Collections</p>
          {results.collections.length === 0 && <p className="muted">Nothing under that name.</p>}
          <ul>
            {results.collections.map((item) => (
              <li key={item.id}>
                <Link to={`/shop/${item.id}`} onClick={() => setSearchOpen(false)}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <p>Prints</p>
          <ul>
            {results.prints.map((item) => (
              <li key={item.id}>
                <Link to={`/shop/${item.collection}/${item.id}`} onClick={() => setSearchOpen(false)}>
                  <Artwork id={item.id} title="" aspect={item.aspect} />
                  <span>
                    {item.title}
                    <small>{getCollection(item.collection).title}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function BagDrawer() {
  const shop = useShop();
  const [step, setStep] = useState("items");
  const [order, setOrder] = useState(null);
  const [form, setForm] = useState({
    email: shop.user?.email || "",
    city: "",
    country: "United States",
  });

  useEffect(() => {
    if (!shop.bagOpen) {
      setStep("items");
      setOrder(null);
    }
  }, [shop.bagOpen]);

  useEffect(() => {
    document.body.style.overflow = shop.bagOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [shop.bagOpen]);

  if (!shop.bagOpen) return null;
  const goods = shop.bag.reduce((sum, line) => sum + line.unit * line.qty, 0);
  const shipping = shippingFor(form.country);

  const submit = (event) => {
    event.preventDefault();
    const placed = shop.placeOrder({
      email: form.email,
      city: form.city,
      country: form.country,
      shipping,
      goods,
    });
    setOrder(placed);
    setStep("done");
  };

  return (
    <div className="modal modal-right" onClick={() => shop.setBagOpen(false)}>
      <aside className="drawer" role="dialog" aria-label="Bag" onClick={(event) => event.stopPropagation()}>
        <header>
          <h2>{step === "done" ? "Order placed" : "Bag"}</h2>
          <button className="text-btn" onClick={() => shop.setBagOpen(false)}>
            Close
          </button>
        </header>
        {step === "done" && order && (
          <div className="order-done">
            <p className="eyebrow">Order {order.id}</p>
            <p>
              A note is waiting with {order.email}. This demo keeps the order on this device — nothing is charged and nothing is shipped.
            </p>
            <button className="add-btn" onClick={() => shop.setBagOpen(false)}>
              Keep looking
            </button>
          </div>
        )}
        {step === "items" && (
          <>
            {shop.bag.length === 0 && <p className="muted empty-copy">Your bag is empty. The gallery is still open.</p>}
            <ul className="bag-list">
              {shop.bag.map((line) => {
                const print = getPrint(line.printId);
                return (
                  <li key={line.key}>
                    <Link to={`/shop/${print.collection}/${print.id}`} onClick={() => shop.setBagOpen(false)}>
                      <Artwork id={print.id} title={print.title} aspect={print.aspect} />
                    </Link>
                    <div>
                      <strong>{print.title}</strong>
                      <p>{line.summary}</p>
                      <p>{shop.formatPrice(line.unit)}</p>
                      <div className="qty">
                        <button aria-label="One fewer" onClick={() => shop.updateQty(line.key, line.qty - 1)}>
                          −
                        </button>
                        <span>{line.qty}</span>
                        <button aria-label="One more" onClick={() => shop.updateQty(line.key, line.qty + 1)}>
                          +
                        </button>
                      </div>
                      <button className="text-btn" onClick={() => shop.removeFromBag(line.key)}>
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            {shop.bag.length > 0 && (
              <div className="bag-foot">
                <p>
                  <span>Subtotal</span>
                  <strong>{shop.formatPrice(goods)}</strong>
                </p>
                <p className="muted">Shipping is added at checkout. Shop prices exclude tax.</p>
                <button className="add-btn" onClick={() => setStep("checkout")}>
                  Checkout
                </button>
              </div>
            )}
          </>
        )}
        {step === "checkout" && (
          <form className="checkout" onSubmit={submit}>
            <label>
              Email
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </label>
            <label>
              City
              <input required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} />
            </label>
            <label>
              Delivery region
              <select value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })}>
                {countries.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>
            </label>
            <p>
              <span>Prints</span>
              <strong>{shop.formatPrice(goods)}</strong>
            </p>
            <p>
              <span>Shipping</span>
              <strong>{shop.formatPrice(shipping)}</strong>
            </p>
            <p>
              <span>Total</span>
              <strong>{shop.formatPrice(goods + shipping)}</strong>
            </p>
            <button className="add-btn" type="submit">
              Place order
            </button>
            <button className="text-btn" type="button" onClick={() => setStep("items")}>
              Back to the bag
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
