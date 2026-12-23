import { Link, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";

const pages = {
  privacy: {
    title: "Privacy",
    body: [
      "Artlog stores a few things in this browser so the shop can remember you: the theme, the currency, your bag, saved prints, and a sign-in that never leaves the device.",
      "The email you type at checkout is kept with the order on this device. This demo does not send it to a server, a payment company, or a mailing list.",
      "If you clear the site’s local storage, the bag, the saved prints, and the sign-in go with it.",
    ],
  },
  terms: {
    title: "Terms",
    body: [
      "Pictures in the shop are editions made to order. A place-order confirmation on this demo is a preview of the studio’s checkout, not a sale. Nothing is charged.",
      "Limited editions list a number. That number is the promise of how many signed copies will be made. Open editions stay available.",
      "Colors on a screen are a cousin of the print, not a twin. Paper, light, and the room will shift them a little, which is part of living with a picture.",
    ],
  },
  shipping: {
    title: "Shipping",
    body: [
      "Prints leave the studio within 7–10 working days of an order. Unframed sheets are rolled in an acid-free tube. Framed pieces travel in a corner-protected crate.",
      "Shipping is $27 to the United States, United Kingdom, Canada and the European Union, and $40 to everywhere else. The bag shows this in the currency you picked.",
      "Shop prices exclude tax. In a full checkout, tax would be added from the delivery address.",
    ],
  },
  missing: {
    title: "This page isn’t on the wall",
    body: ["The link doesn’t match a room in the studio."],
  },
};

export default function Policies({ page }) {
  const { pathname } = useLocation();
  const content = pages[page] || pages.missing;
  useTitle(`${content.title} | Artlog`);
  return (
    <>
      <article className="policy">
        <h1>{content.title}</h1>
        {page === "shipping" && <h2 id="papers">Papers</h2>}
        {page === "shipping" && (
          <p>
            Budget Art Paper is a smooth 170gsm matte. Giclée Fine Art Paper is a heavier 200gsm sheet with deeper blacks. Hahnemühle German Etching is 310gsm cotton rag, for the picture that is staying.
          </p>
        )}
        {content.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {page === "shipping" && (
          <>
            <h2 id="returns">Returns</h2>
            <p>
              Because each print is made when you order it, Artlog can’t take a return for a change of mind. If a piece arrives damaged, or with a print defect, write within 7 days of delivery to support@artlog.studio with photographs. We’ll replace it.
            </p>
          </>
        )}
        {page === "missing" && (
          <>
            <p className="muted">
              There is no page at <code>{pathname}</code>.
            </p>
            <p className="missing-links">
              <Link to="/">Museum</Link>
              <Link to="/artists">Artists</Link>
              <Link to="/galleries">Galleries</Link>
              <Link to="/shop">Shop</Link>
            </p>
          </>
        )}
      </article>
      <Footer />
    </>
  );
}
