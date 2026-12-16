import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";

export default function Auctions() {
  useTitle("Auctions | Artlog");
  return (
    <>
      <section className="auctions">
        <h1>Auctions</h1>
        <div className="empty-lot">
          <div className="peg-rail" />
          <div className="pegs">
            {[0, 1, 2].map((peg) => (
              <div className="empty-peg" key={peg}>
                <span />
                <i />
              </div>
            ))}
          </div>
          <p className="eyebrow">Empty pegs</p>
          <h2>Nothing is up just now</h2>
          <p>
            Proofs and one-off originals from the studio hang here between editions. When a lot opens, it will be announced on this page first.
          </p>
          <Link to="/shop">Have a look round the shop →</Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
