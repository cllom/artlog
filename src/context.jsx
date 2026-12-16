import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { currencies } from "./data";

const KEY = "artlog-state";
const ShopContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function ShopProvider({ children }) {
  const saved = load();
  const [theme, setTheme] = useState(saved.theme || "light");
  const [currency, setCurrency] = useState(saved.currency || "USD");
  const [bag, setBag] = useState(saved.bag || []);
  const [savedIds, setSavedIds] = useState(saved.savedIds || []);
  const [user, setUser] = useState(saved.user || null);
  const [orders, setOrders] = useState(saved.orders || []);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [viewMode, setViewMode] = useState("gallery");

  useEffect(() => {
    document.documentElement.dataset.theme = theme === "dark" ? "dark" : "";
    localStorage.setItem("artlog-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(
      KEY,
      JSON.stringify({ theme, currency, bag, savedIds, user, orders })
    );
  }, [theme, currency, bag, savedIds, user, orders]);

  const api = useMemo(() => {
    const meta = currencies.find((c) => c.id === currency) || currencies[0];
    const formatPrice = (usd) => {
      const value = usd * meta.rate;
      const formatted = value.toLocaleString(meta.locale, {
        minimumFractionDigits: meta.digits,
        maximumFractionDigits: meta.digits,
      });
      return `${meta.symbol}${formatted}`;
    };

    const addToBag = (item) => {
      setBag((prev) => {
        const index = prev.findIndex((line) => line.key === item.key);
        if (index === -1) return [...prev, item];
        return prev.map((line, i) =>
          i === index ? { ...line, qty: line.qty + item.qty } : line
        );
      });
      setBagOpen(true);
    };

    const updateQty = (key, qty) => {
      setBag((prev) =>
        qty <= 0 ? prev.filter((line) => line.key !== key) : prev.map((line) => (line.key === key ? { ...line, qty } : line))
      );
    };

    const removeFromBag = (key) => setBag((prev) => prev.filter((line) => line.key !== key));

    const toggleSaved = (id) => {
      setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    };

    const placeOrder = (details) => {
      const order = {
        id: `AL-${Math.floor(1000 + Math.random() * 9000)}`,
        at: new Date().toISOString(),
        lines: bag,
        ...details,
      };
      setOrders((prev) => [order, ...prev]);
      setBag([]);
      return order;
    };

    return {
      theme,
      setTheme,
      currency,
      setCurrency,
      formatPrice,
      bag,
      addToBag,
      updateQty,
      removeFromBag,
      bagCount: bag.reduce((sum, line) => sum + line.qty, 0),
      bagOpen,
      setBagOpen,
      savedIds,
      toggleSaved,
      isSaved: (id) => savedIds.includes(id),
      user,
      signIn: (email) => setUser({ email, name: email.split("@")[0] }),
      signOut: () => setUser(null),
      orders,
      placeOrder,
      searchOpen,
      setSearchOpen,
      helpOpen,
      setHelpOpen,
      viewMode,
      setViewMode,
    };
  }, [theme, currency, bag, savedIds, user, orders, bagOpen, searchOpen, helpOpen, viewMode]);

  return <ShopContext.Provider value={api}>{children}</ShopContext.Provider>;
}

export function useShop() {
  return useContext(ShopContext);
}
