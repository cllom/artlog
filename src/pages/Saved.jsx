import { Link } from "react-router-dom";
import { Artwork } from "../art";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";
import { useShop } from "../context";
import { getCollection, getPrint } from "../data";

export default function Saved() {
  useTitle("Saved | Artlog");
  const shop = useShop();
  const items = shop.savedIds.map(getPrint).filter(Boolean);
  return (
    <>
      <section className="saved-page">
        <h1>Saved</h1>
        {items.length === 0 ? (
          <p className="muted">
            Nothing saved yet. The bookmark on a print keeps it here, on this device.
          </p>
        ) : (
          <ul className="saved-grid">
            {items.map((print) => (
              <li key={print.id}>
                <Link to={`/shop/${print.collection}/${print.id}`}>
                  <Artwork id={print.id} title={print.title} aspect={print.aspect} />
                  <strong>{print.title}</strong>
                  <span>{getCollection(print.collection).title}</span>
                </Link>
                <button onClick={() => shop.toggleSaved(print.id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <Footer />
    </>
  );
}
