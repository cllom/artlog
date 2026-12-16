import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Artwork } from "../art";
import { useShop } from "../context";
import { collections, getCollection, prints, printsIn } from "../data";
import ViewToggle from "./ViewToggle";

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function HangingLine({ items, initialId }) {
  const scroller = useRef(null);
  const [active, setActive] = useState(0);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const measure = () => {
    const el = scroller.current;
    if (!el) return;
    const pegs = [...el.querySelectorAll(".peg")];
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    pegs.forEach((peg, index) => {
      const center = peg.offsetLeft + peg.offsetWidth / 2;
      const dist = Math.abs(center - mid);
      if (dist < bestDist) {
        best = index;
        bestDist = dist;
      }
    });
    setActive(best);
  };

  useEffect(() => {
    const el = scroller.current;
    if (!el) return undefined;
    if (initialId) {
      const peg = el.querySelector(`[data-id="${initialId}"]`);
      if (peg) {
        el.scrollLeft = peg.offsetLeft - el.clientWidth / 2 + peg.offsetWidth / 2;
      }
    }
    measure();
    const onScroll = () => measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [initialId, items.length]);

  const onPointerDown = (event) => {
    // Touch and pen scroll the line natively; only a mouse needs the drag-to-scroll handling.
    if (event.pointerType !== "mouse") return;
    const el = scroller.current;
    drag.current = { down: true, x: event.clientX, left: el.scrollLeft, moved: false };
    el.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (!drag.current.down) return;
    const dx = event.clientX - drag.current.x;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    scroller.current.scrollLeft = drag.current.left - dx;
  };
  const onPointerUp = () => {
    drag.current.down = false;
  };

  const item = items[active] || items[0];

  return (
    <section className="shop-stage">
      <ViewToggle />
      <div className="wire" aria-hidden="true" />
      <div
        className="line"
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={(event) => {
          if (drag.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            drag.current.moved = false;
          }
        }}
      >
        {items.map((entry) => (
          <article className="peg" data-id={entry.id} key={entry.id}>
            <span className="string" />
            <span className="clip" />
            <Link to={entry.href} aria-label={entry.label}>
              <Artwork id={entry.scene} title={entry.sway || entry.title} aspect={entry.aspect} />
            </Link>
          </article>
        ))}
      </div>
      {item && (
        <div className="shop-copy">
          <div>
            {item.kickerAbove && <p className="eyebrow">{item.kickerAbove}</p>}
            <h1>{item.title}</h1>
            <Link to={item.href}>{item.kicker}</Link>
            {item.sway && <p className="sway">{item.sway}</p>}
          </div>
          <div className="shop-count">
            <p>
              {pad(active + 1)}
              <span> —— </span>
              {pad(items.length)}
            </p>
            <p>Drag to run the line</p>
          </div>
        </div>
      )}
    </section>
  );
}

export function CollectionList({ initialId }) {
  const shop = useShop();
  const [tab, setTab] = useState(initialId || "all");

  const tabs = [
    { id: "all", title: "All prints", count: prints.length },
    ...collections.map((collection) => ({
      id: collection.id,
      title: collection.title,
      count: printsIn(collection.id).length,
    })),
  ];
  const current = tab === "all" ? null : getCollection(tab);
  const shown = current ? printsIn(current.id) : prints;

  const onKeyDown = (event) => {
    const index = tabs.findIndex((item) => item.id === tab);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    setTab(tabs[next].id);
    event.currentTarget.querySelector(`[data-tab="${tabs[next].id}"]`)?.focus();
  };

  return (
    <div className="index-list">
      <p className="eyebrow">Browse the prints</p>
      <div className="tabs" role="tablist" aria-label="Collections" onKeyDown={onKeyDown}>
        {tabs.map((item) => (
          <button
            key={item.id}
            role="tab"
            id={`list-tab-${item.id}`}
            data-tab={item.id}
            aria-selected={tab === item.id}
            aria-controls="list-panel"
            tabIndex={tab === item.id ? 0 : -1}
            onClick={() => setTab(item.id)}
          >
            {item.title}
            <span>{item.count}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="list-panel" aria-labelledby={`list-tab-${tab}`}>
        <header className="list-head">
          <div>
            <h1>{current ? current.title : "All prints"}</h1>
            <p>{current ? current.line : `Every print on the wall, across ${collections.length} collections.`}</p>
          </div>
          <p className="list-count">
            {shown.length} {shown.length === 1 ? "print" : "prints"}
          </p>
        </header>
        {current && <p className="list-text">{current.text}</p>}
        <ul className="list-grid">
          {shown.map((print) => (
            <li key={print.id}>
              <Link className="list-card" to={`/shop/${print.collection}/${print.id}`}>
                <div className={`thumb ${print.aspect}`}>
                  <Artwork id={print.id} title={print.title} aspect={print.aspect} />
                </div>
                <div className="list-meta">
                  <div>
                    {!current && <span>{getCollection(print.collection).title}</span>}
                    <strong>{print.title}</strong>
                    <span>{print.edition ? `Edition of ${print.edition}` : "Open edition"}</span>
                  </div>
                  <p>From {shop.formatPrice(print.price)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
