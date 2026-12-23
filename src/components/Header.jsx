import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { currencies } from "../data";
import { useShop } from "../context";
import { HelpPanel } from "./Overlays";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || "");

export default function Header() {
  const shop = useShop();
  const [menu, setMenu] = useState(false);
  // The Artist and Galleries tabs, and a single gallery's room, are all part of the Index.
  const inGallery = /^\/(artists|galleries)(\/|$)/.test(useLocation().pathname);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        shop.setSearchOpen(true);
        shop.setHelpOpen(false);
      }
      if (event.key === "Escape") {
        shop.setSearchOpen(false);
        shop.setHelpOpen(false);
        shop.setBagOpen(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shop]);

  return (
    <header className="header">
      <Link to="/" className="wordmark" aria-label="Artlog — home" onClick={() => setMenu(false)}>
        {/* Two files: dark lettering for the light theme, light lettering for the dark theme. */}
        <img className="logo-light" src={`${import.meta.env.BASE_URL}logo.png`} alt="" width="86" height="34" />
        <img className="logo-dark" src={`${import.meta.env.BASE_URL}logo-dark.png`} alt="" width="86" height="34" />
      </Link>
      <button
        className="icon-btn menu-btn"
        aria-expanded={menu}
        aria-label={menu ? "Close the menu" : "Open the menu"}
        onClick={() => {
          setMenu((open) => !open);
          shop.setHelpOpen(false);
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {menu ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
      <nav
        className={menu ? "nav open" : "nav"}
        aria-label="Main"
        onClick={(event) => {
          // On phones the nav is a drop-down panel: following any link in it closes it.
          if (event.target.closest("a")) setMenu(false);
        }}
      >
        <NavLink to="/" end className={({ isActive }) => (isActive || inGallery ? "active" : undefined)}>
          Index
        </NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/info">Info</NavLink>
        <NavLink to="/auctions">Auctions</NavLink>
        <div className="help-wrap">
          <button aria-expanded={shop.helpOpen} onClick={() => shop.setHelpOpen(!shop.helpOpen)}>
            Help
          </button>
          {shop.helpOpen && <HelpPanel />}
        </div>
        {/* Shown only on phones, where these controls no longer fit in the header bar. */}
        <div className="nav-extras">
          <Link to="/saved">Saved</Link>
          <Link to="/sign-in">{shop.user ? `Signed in as ${shop.user.name}` : "Sign in"}</Link>
          <button onClick={() => shop.setTheme(shop.theme === "dark" ? "light" : "dark")}>
            {shop.theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
          <label>
            Currency
            <select value={shop.currency} onChange={(event) => shop.setCurrency(event.target.value)}>
              {currencies.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id}
                </option>
              ))}
            </select>
          </label>
        </div>
      </nav>
      <div className="header-tools">
        <button className="search-pill" onClick={() => shop.setSearchOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6" />
            <path d="M16 16l4 4" />
          </svg>
          <span>Search</span>
          <kbd>{isMac ? "⌘" : "Ctrl"}K</kbd>
        </button>
        <button className="icon-btn search-icon-btn" aria-label="Search" onClick={() => shop.setSearchOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6" />
            <path d="M16 16l4 4" />
          </svg>
        </button>
        <label className="currency wide-only">
          <span className="sr-only">Currency</span>
          <select value={shop.currency} onChange={(event) => shop.setCurrency(event.target.value)} aria-label="Currency">
            {currencies.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id}
              </option>
            ))}
          </select>
        </label>
        <button
          className="icon-btn wide-only"
          aria-label={shop.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => shop.setTheme(shop.theme === "dark" ? "light" : "dark")}
        >
          {shop.theme === "dark" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16 13a6 6 0 0 1-8-8 7 7 0 1 0 8 8z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
            </svg>
          )}
        </button>
        <Link to="/saved" className="icon-btn wide-only" aria-label="Saved">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3.2L6 20V5a1 1 0 0 1 1-1z" />
          </svg>
        </Link>
        <Link to="/sign-in" className="icon-btn wide-only" aria-label={shop.user ? `Signed in as ${shop.user.name}` : "Sign in"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="3.2" />
            <path d="M5 19c1.4-3 3.8-4.5 7-4.5S17.6 16 19 19" />
          </svg>
        </Link>
        <button className="icon-btn bag-btn" aria-label={`Bag, ${shop.bagCount} items`} onClick={() => shop.setBagOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 8h12l-1 12H7L6 8z" />
            <path d="M9 8V7a3 3 0 0 1 6 0v1" />
          </svg>
          <span>({shop.bagCount})</span>
        </button>
      </div>
    </header>
  );
}
