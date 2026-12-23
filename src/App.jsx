import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Overlays from "./components/Overlays";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import PrintPage from "./pages/PrintPage";
import Info from "./pages/Info";
import Auctions from "./pages/Auctions";
import Saved from "./pages/Saved";
import SignIn from "./pages/SignIn";
import Policies from "./pages/Policies";
import { useShop } from "./context";

function ScrollReset() {
  const { pathname } = useLocation();
  const shop = useShop();
  useEffect(() => {
    window.scrollTo(0, 0);
    shop.setBagOpen(false);
    shop.setSearchOpen(false);
    shop.setHelpOpen(false);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollReset />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artists" element={<Home view="artists" />} />
          <Route path="/galleries" element={<Home view="galleries" />} />
          <Route path="/galleries/:galleryId" element={<Home view="galleries" />} />
          {/* Near-miss addresses people are likely to type. */}
          <Route path="/museum" element={<Navigate to="/" replace />} />
          <Route path="/index" element={<Navigate to="/" replace />} />
          <Route path="/artist" element={<Navigate to="/artists" replace />} />
          <Route path="/gallery" element={<Navigate to="/galleries" replace />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:collectionId" element={<Shop />} />
          <Route path="/shop/:collectionId/:printId" element={<PrintPage />} />
          <Route path="/info" element={<Info />} />
          <Route path="/auctions" element={<Auctions />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/privacy" element={<Policies page="privacy" />} />
          <Route path="/terms" element={<Policies page="terms" />} />
          <Route path="/shipping" element={<Policies page="shipping" />} />
          <Route path="*" element={<Policies page="missing" />} />
        </Routes>
      </main>
      <Overlays />
    </>
  );
}
