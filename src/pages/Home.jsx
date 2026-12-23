import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import { useTitle } from "../useTitle";
import Gallery from "../components/Gallery";
import { ArtistList, GalleryList } from "../components/Line";
import { IndexTabs } from "../components/ViewToggle";
import { getGallery, getPrint } from "../data";

const TITLES = {
  museum: "Artlog | Prints & Editions",
  artists: "Artists | Artlog",
  galleries: "Galleries | Artlog",
};

// view: "museum" (/), "artists" (/artists) or "galleries" (/galleries and /galleries/:galleryId).
export default function Home({ view = "museum" }) {
  const { galleryId } = useParams();
  const venue = galleryId ? getGallery(galleryId) : null;
  useTitle(venue ? `${venue.name} | Artlog` : TITLES[view]);

  if (galleryId && !venue) {
    return (
      <div className="policy">
        <h1>That gallery is not on the list</h1>
        <Link to="/galleries">Back to the galleries</Link>
      </div>
    );
  }

  // One gallery: the same walk-through room, hung with that gallery's works.
  if (venue) {
    return <Gallery key={venue.id} works={venue.works.map(getPrint)} venue={venue} />;
  }

  if (view === "artists" || view === "galleries") {
    return (
      <div className="list-page">
        <IndexTabs current={view} />
        {view === "artists" ? <ArtistList /> : <GalleryList />}
        <Footer />
      </div>
    );
  }
  return <Gallery key="museum" />;
}
