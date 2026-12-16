import { useShop } from "../context";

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
