import Footer from "../components/Footer";
import { useTitle } from "../useTitle";
import Gallery from "../components/Gallery";
import { CollectionList } from "../components/Line";
import ViewToggle from "../components/ViewToggle";
import { useShop } from "../context";

export default function Home() {
  useTitle("Artlog | Prints & Editions");
  const { viewMode } = useShop();
  if (viewMode === "list") {
    return (
      <div className="list-page">
        <ViewToggle />
        <CollectionList />
        <Footer />
      </div>
    );
  }
  return <Gallery />;
}
