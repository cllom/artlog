import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Artwork } from "../art";
import { useShop } from "../context";
import { artistOf, collections, galleries, getCollection, prints } from "../data";
import GalleryLogo from "./GalleryLogo";
import { IndexTabs } from "./ViewToggle";

/* Room geometry, in px of room space. The visitor stands inside a ring of wall bays. */
const BAY = 420; // width of one wall bay
const EYE = 1100; // distance from the eye to the picture plane (CSS perspective)
const UP = 310; // ceiling height above eye level
const DOWN = 300; // floor depth below eye level
const FLOOR_DEPTH = 1500; // how far each floor slab runs in from the wall
const CEILING_DEPTH = 1200;
const HIDE_BEYOND = 45; // most degrees either side of straight ahead that are ever built
const SPARE = 10; // degrees built past the edge of the screen, so a bay is ready before it swings into view
const RAD = Math.PI / 180;
const MIN_BAYS = 24; // fewer bays than this and the ring is tighter than the floor slabs are deep

function mod(n, m) {
  return ((n % m) + m) % m;
}

function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

// `works` is what hangs in the room. With a `venue` (one gallery) the room is labelled for it;
// without one it is the whole museum, grouped into rooms by collection.
export default function Gallery({ works = prints, venue = null }) {
  const shop = useShop();
  const stageRef = useRef(null);
  const roomRef = useRef(null);
  const motion = useRef({
    offset: 0,
    velocity: 0,
    dragging: false,
    moved: false,
    pending: null,
    originX: 0,
    startOffset: 0,
    lastT: 0,
    target: null,
    lookX: 0,
    lookY: 0,
    lookToX: 0,
    lookToY: 0,
    lean: 0,
  });
  const view = useRef({ depth: 0, bayPx: BAY, cone: 0, eye: 0 });
  const openRef = useRef(null);
  const placeRef = useRef(() => {});
  const [frontIndex, setFrontIndex] = useState(0);
  // First and last bay that exist right now, counted along the walk. Only the bays that can
  // reach the screen are built: each one carries large wall, floor and ceiling surfaces, and
  // the whole ring at once needs more graphics memory than a phone will give a page.
  const [span, setSpan] = useState([-1, 1]);
  const [dragging, setDragging] = useState(false);
  const [open, setOpen] = useState(null);

  const n = works.length;
  // Hang the works round the ring as many times as it takes to close it, so the walk loops.
  const copies = Math.max(2, Math.ceil(MIN_BAYS / n));
  const bays = Array.from({ length: copies }).flatMap(() => works);
  const step = 360 / bays.length;
  const radius = BAY / (2 * Math.tan(Math.PI / bays.length));
  const front = works[frontIndex];
  const collection = getCollection(front.collection);
  const roomNumber = collections.findIndex((item) => item.id === collection.id) + 1;
  openRef.current = open;

  // A layout effect, so the room is measured and trimmed to what is in view before the first paint.
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stage = stageRef.current;
    let frame = 0;
    let painted = "";

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      // Keep a good strip of floor in view below the wall so the room reads as a room.
      const byHeight = (rect.height * 0.54 - 215) / DOWN;
      const byWidth = rect.width / (BAY * 0.95);
      const scale = clamp(Math.min(byHeight, byWidth), 0.6, 1.25);
      view.current = {
        depth: EYE / scale - EYE,
        bayPx: BAY * scale,
        cone: Math.atan(rect.width / 2 / EYE), // half the horizontal field of view
        eye: radius - EYE / scale, // how far the eye stands from the middle of the room
      };
    };

    const place = () => {
      const m = motion.current;
      const v = view.current;
      const stride = reduced ? 0 : Math.sin(m.offset * Math.PI * 2) ** 2 * 5;
      const yaw = m.lookX * 4 + m.lean;
      const pitch = -m.lookY * 2.5;
      const transform =
        `translateZ(${EYE}px) rotateX(${pitch.toFixed(3)}deg) rotateY(${yaw.toFixed(3)}deg) ` +
        `translate3d(0, ${stride.toFixed(2)}px, ${(radius - v.depth - EYE).toFixed(1)}px) ` +
        `rotateY(${(m.offset * step).toFixed(4)}deg)`;
      if (transform === painted) return;
      painted = transform;
      if (roomRef.current) roomRef.current.style.transform = transform;

      // How far round the wall the screen can see: follow the sight line through the edge of
      // the stage out to the wall, and take that point's angle from the middle of the room.
      let arc = HIDE_BEYOND;
      if (v.eye > 0) {
        const cone = v.cone + Math.abs(yaw) * RAD;
        arc = (cone - Math.asin(Math.min(1, (v.eye / radius) * Math.sin(cone)))) / RAD;
      }
      const reach = Math.min(arc + step / 2 + SPARE, HIDE_BEYOND) / step;
      const first = Math.ceil(m.offset - reach);
      const last = Math.floor(m.offset + reach);
      setSpan((current) => (current[0] === first && current[1] === last ? current : [first, last]));
      const index = mod(Math.round(m.offset), n);
      setFrontIndex((current) => (current === index ? current : index));
    };

    const tick = () => {
      const m = motion.current;
      const before = m.offset;
      if (!m.dragging && !openRef.current) {
        if (m.target != null) {
          const delta = m.target - m.offset;
          m.offset += delta * (reduced ? 1 : 0.14);
          m.velocity = 0;
          if (Math.abs(delta) < 0.004) {
            m.offset = m.target;
            m.target = null;
          }
        } else if (Math.abs(m.velocity) > 0.012) {
          m.offset += m.velocity;
          m.velocity *= reduced ? 0 : 0.94;
        } else if (!reduced) {
          const resting = Math.round(m.offset);
          const delta = resting - m.offset;
          if (Math.abs(delta) > 0.004) m.offset += delta * 0.14;
          else m.offset = resting;
          m.velocity = 0;
        } else {
          m.offset = Math.round(m.offset);
          m.velocity = 0;
        }
      }
      if (!reduced) {
        // Turn the head slightly toward the direction of travel, and ease the look-around.
        const pace = m.dragging ? 0 : clamp((m.offset - before) * 24, -2.5, 2.5);
        m.lean += (pace - m.lean) * 0.08;
        m.lookX += (m.lookToX - m.lookX) * 0.07;
        m.lookY += (m.lookToY - m.lookY) * 0.07;
      }
      place();
      frame = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      painted = "";
      place();
    };

    measure();
    placeRef.current = place;
    place();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", onResize);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(onResize) : null;
    observer?.observe(stage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      placeRef.current = () => {};
    };
  }, [n, step, radius]);

  useEffect(() => {
    const el = stageRef.current;
    const onWheel = (event) => {
      if (openRef.current) return;
      event.preventDefault();
      const m = motion.current;
      m.target = null;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 80 : 1;
      const nudge = (event.deltaY + event.deltaX) * unit * 0.0018;
      m.offset += nudge;
      m.velocity = clamp(m.velocity * 0.8 + nudge, -0.3, 0.3);
      placeRef.current();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") stepBy(1);
      if (event.key === "ArrowLeft") stepBy(-1);
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const stepBy = (dir) => {
    const m = motion.current;
    const base = m.target != null ? m.target : Math.round(m.offset);
    m.target = base + dir;
    m.velocity = 0;
  };

  const onPointerDown = (event) => {
    if (event.target.closest("[data-ui]") || openRef.current) return;
    const piece = event.target.closest("[data-print]");
    const m = motion.current;
    m.dragging = true;
    m.moved = false;
    m.pending = piece?.dataset.print || null;
    m.originX = event.clientX;
    m.startOffset = m.offset;
    m.velocity = 0;
    m.target = null;
    m.lastT = performance.now();
    setDragging(true);
    if (event.isTrusted) event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    const m = motion.current;
    if (!m.dragging) {
      // Not walking: moving the mouse turns the head a little.
      if (event.pointerType !== "mouse" || openRef.current) return;
      const rect = event.currentTarget.getBoundingClientRect();
      m.lookToX = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      m.lookToY = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
      return;
    }
    const dx = event.clientX - m.originX;
    if (Math.abs(dx) > 6) m.moved = true;
    const next = m.startOffset - dx / view.current.bayPx;
    const now = performance.now();
    const dt = Math.max(8, now - m.lastT);
    m.velocity = clamp(((next - m.offset) / dt) * 16, -0.3, 0.3);
    m.offset = next;
    m.lastT = now;
    placeRef.current();
  };

  const onPointerUp = () => {
    const m = motion.current;
    if (!m.dragging) return;
    m.dragging = false;
    setDragging(false);
    if (!m.moved && m.pending) setOpen(m.pending);
  };

  const onPointerLeave = () => {
    const m = motion.current;
    m.lookToX = 0;
    m.lookToY = 0;
  };

  const opened = open ? prints.find((item) => item.id === open) : null;
  const openedCollection = opened ? getCollection(opened.collection) : null;

  const roomVars = {
    perspective: `${EYE}px`,
    "--bay-w": `${BAY}px`,
    "--up": `${UP}px`,
    "--down": `${DOWN}px`,
    "--floor-d": `${FLOOR_DEPTH}px`,
    "--floor-far": `${((BAY / 2) * (1 - FLOOR_DEPTH / radius)).toFixed(2)}px`,
    "--ceil-d": `${CEILING_DEPTH}px`,
    "--ceil-far": `${((BAY / 2) * (1 - CEILING_DEPTH / radius)).toFixed(2)}px`,
  };

  return (
    <div
      className={`stage ${dragging ? "is-dragging" : ""}`}
      ref={stageRef}
      style={roomVars}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerLeave}
    >
      <div className="gallery-room" ref={roomRef}>
        {Array.from({ length: span[1] - span[0] + 1 }, (_, slot) => {
          const i = mod(span[0] + slot, bays.length);
          const print = bays[i];
          const firstOfRoom =
            !venue && works.findIndex((item) => item.collection === print.collection) === i % n;
          const room = firstOfRoom ? getCollection(print.collection) : null;
          return (
            <div
              key={i}
              className="bay"
              style={{ transform: `rotateY(${-i * step}deg) translateZ(${-radius}px)` }}
            >
              <div className="bay-ceiling" />
              <div className="bay-floor" />
              <div className="bay-wall" />
              <div className="lamp" />
              {i % 3 === 1 && (
                <div className="bench" aria-hidden="true">
                  <i className="bench-shadow" />
                  <i className="bench-side" />
                  <i className="bench-side right" />
                  <i className="bench-top" />
                  <i className="bench-front" />
                </div>
              )}
              {room && (
                <div className="wall-text">
                  <span>
                    Room {collections.indexOf(room) + 1} ·{" "}
                    {works.filter((item) => item.collection === room.id).length} works
                  </span>
                  <strong>{room.title}</strong>
                  <p>{room.line}</p>
                </div>
              )}
              {venue && i % n === 0 && (
                <div className="wall-text venue">
                  <GalleryLogo gallery={venue} size={50} />
                  <div>
                    <span>Gallery · {n} example works</span>
                    <strong>{venue.name}</strong>
                  </div>
                </div>
              )}
              <figure className={`hang ${print.aspect}`} data-print={print.id}>
                <div className="hang-shadow" />
                <div className="frame">
                  <Artwork id={print.id} title={print.title} aspect={print.aspect} />
                </div>
                <figcaption className="label">
                  <strong>{print.title}</strong>
                  <span>
                    {artistOf(print).name} · {print.edition ? `Edition of ${print.edition}` : "Open edition"}
                  </span>
                  <span>From {shop.formatPrice(print.price)}</span>
                </figcaption>
              </figure>
            </div>
          );
        })}
      </div>
      <div data-ui>
        <IndexTabs current={venue ? "galleries" : "museum"} />
      </div>
      <div className="caption" data-ui aria-live="polite">
        <div />
        {venue ? (
          <div className="caption-center">
            <p>
              Gallery {venue.index + 1} of {galleries.length}
            </p>
            <h1>{venue.name}</h1>
            <div className="caption-links">
              <Link to="/galleries">← All galleries</Link>
              {venue.site && (
                <a
                  href={venue.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${venue.name} website, ${venue.host} (opens in a new tab)`}
                >
                  {venue.host} ↗
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="caption-center">
            <p>
              Room {roomNumber} of {collections.length}
            </p>
            <h1>{collection.title}</h1>
            <Link to={`/shop/${collection.id}`}>Enter the collection →</Link>
          </div>
        )}
        <div className="caption-side">
          <p>Scroll or drag to walk the room</p>
          <p>Click a painting to look closer</p>
          <div className="arrows">
            <button aria-label="Previous painting" onClick={() => stepBy(-1)}>
              ←
            </button>
            <button aria-label="Next painting" onClick={() => stepBy(1)}>
              →
            </button>
          </div>
        </div>
      </div>
      {opened && (
        <div className="modal" data-ui onClick={() => setOpen(null)}>
          <div className="closer" role="dialog" aria-label={opened.title} onClick={(event) => event.stopPropagation()}>
            <Artwork id={opened.id} title={opened.title} aspect={opened.aspect} />
            <div>
              <p className="eyebrow">{openedCollection.title}</p>
              <h2>{opened.title}</h2>
              <p className="price">{shop.formatPrice(opened.price)}</p>
              <p>{opened.text}</p>
              <div className="closer-actions">
                <Link className="add-btn" to={`/shop/${opened.collection}/${opened.id}`}>
                  View the print
                </Link>
                <Link className="text-link" to={`/shop/${opened.collection}`}>
                  Enter the collection →
                </Link>
              </div>
            </div>
            <button className="text-btn closer-x" onClick={() => setOpen(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
