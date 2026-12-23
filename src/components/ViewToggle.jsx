import { useNavigate } from "react-router-dom";
import { useShop } from "../context";

// Shop: the hanging line or the list of prints.
export default function ViewToggle() {
  const { viewMode, setViewMode } = useShop();
  return (
    <div className="view-toggle" role="group" aria-label="View">
      <button aria-pressed={viewMode === "gallery"} onClick={() => setViewMode("gallery")}>
        Gallery
      </button>
      <button aria-pressed={viewMode === "list"} onClick={() => setViewMode("list")}>
        List
      </button>
    </div>
  );
}

const INDEX_VIEWS = [
  { id: "museum", label: "Museum", to: "/" },
  { id: "artists", label: "Artist", to: "/artists" },
  { id: "galleries", label: "Galleries", to: "/galleries" },
];

// Index: the walk-through museum, the artists, or the galleries. Each tab has its own address,
// so it can be linked to, reloaded, and reached with the browser's back button.
export function IndexTabs({ current }) {
  const navigate = useNavigate();
  return (
    <div className="view-toggle" role="group" aria-label="Index view">
      {INDEX_VIEWS.map((view) => (
        <button key={view.id} aria-pressed={current === view.id} onClick={() => navigate(view.to)}>
          {view.label}
        </button>
      ))}
    </div>
  );
}
