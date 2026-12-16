import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Artwork } from "../art";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";
import { useShop } from "../context";
import {
  frames,
  getCollection,
  getPrint,
  papers,
  prints,
  printsIn,
  resolvedPaper,
  signs,
  sizes,
  unitPrice,
} from "../data";

export default function PrintPage() {
  const { collectionId, printId } = useParams();
  const print = getPrint(printId);
  const collection = getCollection(collectionId);
  const shop = useShop();
  const [paper, setPaper] = useState("budget");
  const [size, setSize] = useState("a3");
  const [sign, setSign] = useState("unsigned");
  const [frame, setFrame] = useState("none");
  const [qty, setQty] = useState(1);
  const [more, setMore] = useState(false);
  const [slide, setSlide] = useState(0);
  const [room, setRoom] = useState(false);
  const [openPanel, setOpenPanel] = useState("");

  const valid = print && collection && print.collection === collection.id;
  useTitle(valid ? `${print.title} | Print | Artlog` : "Print | Artlog");

  const paperId = resolvedPaper(paper, sign, frame);
  const price = valid ? unitPrice(print, { paper, size, sign, frame }) : 0;
  const upgrade = sign === "signed" || frame !== "none";
  const sizeMeta = sizes.find((item) => item.id === size);

  const others = useMemo(() => {
    if (!valid) return [];
    return prints.filter((item) => item.collection !== print.collection).slice(0, 4);
  }, [valid, print]);

  if (!valid) {
    return (
      <div className="policy">
        <h1>This print isn’t on the wall</h1>
        <Link to="/shop">Back to prints</Link>
      </div>
    );
  }

  const add = () => {
    const paperLabel = papers.find((item) => item.id === paperId).label;
    const sizeLabel = sizes.find((item) => item.id === size).label;
    const signLabel = signs.find((item) => item.id === sign).label;
    const frameLabel = frames.find((item) => item.id === frame).label;
    shop.addToBag({
      key: `${print.id}-${paperId}-${size}-${sign}-${frame}`,
      printId: print.id,
      qty,
      unit: price,
      summary: `${paperLabel} · ${sizeLabel} · ${signLabel} · ${frameLabel}`,
    });
  };

  return (
    <>
      <article className="product">
        <div className="product-media">
          <button className="print-stage" onClick={() => setSlide((n) => (n + 1) % 2)} aria-label="Next view of the print">
            <div className={slide ? "is-detail" : ""}>
              <Artwork id={print.id} title={print.title} aspect={print.aspect} />
            </div>
          </button>
          <div className="media-tools">
            <span>{slide + 1}/2</span>
            <button onClick={() => setRoom(true)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9l8-5 8 5v10H4V9z" />
                <path d="M10 19v-6h4v6" />
              </svg>
              View in room
            </button>
            <button
              aria-pressed={shop.isSaved(print.id)}
              aria-label={shop.isSaved(print.id) ? `Remove ${print.title} from saved` : `Save ${print.title}`}
              onClick={() => shop.toggleSaved(print.id)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3.2L6 20V5a1 1 0 0 1 1-1z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="product-copy">
          <Link to="/shop" className="back-prints">
            + Prints
          </Link>
          <h1>{collection.title}</h1>
          <h2>{print.title}</h2>
          <p className={more ? "lede" : "lede clamp"}>{print.text}</p>
          <button className="text-btn read-more" onClick={() => setMore((v) => !v)}>
            {more ? "Read less −" : "Read more +"}
          </button>
          <p className="price">{shop.formatPrice(price)}</p>
          {print.edition ? (
            <p className="edition">
              <span aria-hidden="true">★</span> Limited edition of {print.edition}
            </p>
          ) : (
            <p className="edition">Open edition</p>
          )}
          <p className="muted">Shop prices exclude tax. Applicable tax is calculated from your delivery address and added at checkout.</p>

          <OptionGroup
            label="Paper"
            value={papers.find((item) => item.id === paperId).label}
            options={papers}
            selected={paperId}
            onSelect={(id) => {
              if (upgrade && id === "budget") return;
              setPaper(id);
            }}
            disabled={(id) => upgrade && id === "budget"}
          />
          <OptionGroup
            label="Size"
            value={sizeMeta.short}
            options={sizes}
            selected={size}
            onSelect={setSize}
          />
          <OptionGroup label="Signature" value={signs.find((item) => item.id === sign).label} options={signs} selected={sign} onSelect={setSign} />
          <OptionGroup label="Frame" value={frames.find((item) => item.id === frame).label} options={frames} selected={frame} onSelect={setFrame} />

          <div className="buy-row">
            <div className="qty">
              <button aria-label="One fewer" disabled={qty === 1} onClick={() => setQty((q) => q - 1)}>
                −
              </button>
              <span>{qty}</span>
              <button aria-label="One more" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
            </div>
            <button className="add-btn" onClick={add}>
              add to bag
            </button>
          </div>

          <div className="folds">
            <Fold title="Paper & sizes" id="papers" open={openPanel} setOpen={setOpenPanel}>
              {papers.map((item) => (
                <p key={item.id}>
                  <strong>{item.label}.</strong> {item.detail}
                </p>
              ))}
              <p>Sizes run from A3 to A0. The preview in the room uses the size you have selected.</p>
            </Fold>
            <Fold title="Delivery info" id="delivery" open={openPanel} setOpen={setOpenPanel}>
              <p>
                Prints are made to order and leave the studio within 7–10 working days. Framed pieces travel in a corner-protected crate. Unframed sheets ship rolled in an acid-free tube. Tracked worldwide.
              </p>
              <p>Shipping is $27 to the United States, United Kingdom, Canada and European Union, and $40 elsewhere, shown in your chosen currency.</p>
            </Fold>
            <Fold title="Returns policy" id="returns" open={openPanel} setOpen={setOpenPanel}>
              <p>
                Every print is made to order, so Artlog can’t accept a return for a change of mind. If something arrives damaged, or with a print defect, write within 7 days of delivery to support@artlog.studio with a few clear photos.
              </p>
            </Fold>
          </div>
          <p className="muted">
            Questions about this picture: <a href="mailto:support@artlog.studio">support@artlog.studio</a>
          </p>
        </div>
      </article>

      <section className="more-prints">
        <h2>Get the collection</h2>
        <div className="mini-row">
          {printsIn(collection.id).map((item) => (
            <Link key={item.id} to={`/shop/${collection.id}/${item.id}`}>
              <Artwork id={item.id} title={item.title} aspect={item.aspect} />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
        <h2>You may also like</h2>
        <div className="mini-row">
          {others.map((item) => (
            <Link key={item.id} to={`/shop/${item.collection}/${item.id}`}>
              <Artwork id={item.id} title={item.title} aspect={item.aspect} />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </section>
      <Footer />

      {room && (
        <div className="modal" onClick={() => setRoom(false)}>
          <div className="room" role="dialog" aria-label="View in room" onClick={(event) => event.stopPropagation()}>
            <button className="text-btn" onClick={() => setRoom(false)}>
              Close
            </button>
            <div className="room-wall">
              <div className="room-print" style={{ width: `${sizeMeta.room * 100}%` }}>
                <Artwork id={print.id} title={print.title} aspect={print.aspect} />
              </div>
              <div className="sofa" />
            </div>
            <p>
              {print.title} · {sizeMeta.label}
              {frame !== "none" ? ` · ${frames.find((item) => item.id === frame).label}` : ""}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function OptionGroup({ label, value, options, selected, onSelect, disabled }) {
  return (
    <fieldset className="options">
      <legend>
        <span>{label}</span> {value}
      </legend>
      <div className="choices">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected === option.id}
            disabled={disabled?.(option.id)}
            onClick={() => onSelect(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Fold({ title, id, open, setOpen, children }) {
  const isOpen = open === id;
  return (
    <div className="fold">
      <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? "" : id)}>
        {title}
        <span>{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && <div>{children}</div>}
    </div>
  );
}
