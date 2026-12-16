import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";
import HangingLine, { CollectionList } from "../components/Line";
import ViewToggle from "../components/ViewToggle";
import { useShop } from "../context";
import { collections, getCollection, printsIn } from "../data";

export default function Shop() {
  const { collectionId } = useParams();
  const collection = collectionId ? getCollection(collectionId) : null;
  const { viewMode } = useShop();
  useTitle(collection ? `${collection.title} | Artlog` : "Prints | Artlog");

  if (collectionId && !collection) {
    return (
      <div className="policy">
        <h1>That collection has left the wall</h1>
        <Link to="/shop">Back to the shop</Link>
      </div>
    );
  }

  if (viewMode === "list") {
    return (
      <div className="list-page">
        <ViewToggle />
        <CollectionList key={collectionId || "all"} initialId={collectionId} />
        <Footer />
      </div>
    );
  }

  const items = collection
    ? printsIn(collection.id).map((print) => ({
        id: print.id,
        title: print.title,
        href: `/shop/${collection.id}/${print.id}`,
        kicker: "View the print →",
        kickerAbove: collection.title,
        sway: print.edition ? `Edition of ${print.edition}` : "Open edition",
        scene: print.id,
        aspect: print.aspect,
        label: `${print.title} — view the print`,
      }))
    : collections.map((item) => {
        const hero = printsIn(item.id)[0];
        const count = printsIn(item.id).length;
        return {
          id: item.id,
          title: item.title,
          href: `/shop/${item.id}`,
          kicker: `${count} prints — tap to open`,
          sway: hero.title,
          scene: hero.id,
          aspect: hero.aspect,
          label: `${item.title} — ${count} prints — tap to open`,
        };
      });

  return (
    <>
      <HangingLine items={items} initialId={collectionId} />
      <Footer />
    </>
  );
}
