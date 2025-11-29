import React, { useState, useEffect, useRef } from "react";
import { FiSearch, FiX } from "react-icons/fi";

// Search.jsx
// Props:
// - items: array of {id,title,description,category}
// - onSelect(item): called when user chooses a result
// - onResults(results, query): optional callback called whenever filtered results change
// - placeholder, debounceMs
export default function Search({
  items = [],
  onSelect = () => {},
  onResults = () => {},
  placeholder = "Search recipes...",
  debounceMs = 250,
}) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => runSearch(), debounceMs);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, items]);

  function normalize(s) {
    return String(s || "").toLowerCase().trim();
  }

  function matchesItem(item, q) {
    if (!q) return true;
    const qLow = q.toLowerCase();
    const title = String(item.title || "").toLowerCase();
    const desc = String(item.description || "").toLowerCase();
    const full = `${title} ${desc}`;

    if (full.includes(qLow)) return true;
    const words = full.split(/\W+/).filter(Boolean);
    return words.some((w) => w.startsWith(qLow));
  }

  function runSearch() {
    const q = normalize(query);
    if (!q) {
      setFiltered([]);
      setIsOpen(false);
      setActiveIndex(-1);
      onResults([], q); // notify parent of empty
      return;
    }

    const results = items.filter((it) => matchesItem(it, q)).slice(0, 12);
    setFiltered(results);
    setIsOpen(results.length > 0);
    setActiveIndex(results.length ? 0 : -1);
    onResults(results, q); // notify parent
  }

  function clearAndClose() {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    setQuery("");
    setFiltered([]);
    setIsOpen(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
    onResults([], ""); // notify parent cleared
  }

  function handleSelect(item) {
    setQuery("");
    clearAndClose();
    onSelect(item);
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      clearAndClose();
      return;
    }

    if (!isOpen) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[activeIndex]) handleSelect(filtered[activeIndex]);
    }
  }

  // Close on click outside
  useEffect(() => {
    function onDocClick(e) {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        inputRef.current &&
        !inputRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function highlight(text) {
    const q = normalize(query);
    if (!q) return text;
    const low = String(text || "").toLowerCase();
    const idx = low.indexOf(q);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span className="match" style={{ background: "#fef3c7", padding: "0 0.12rem", borderRadius: 2 }}>
          {text.slice(idx, idx + q.length)}
        </span>
        {text.slice(idx + q.length)}
      </>
    );
  }

  return (
    <div className="searching">
      <div style={{ display: "flex", gap: 8, alignItems: "center", position: "relative" }}>
        <div style={{ position: "relative", flex: 1 }}>
          {/* left icon */}
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#6b7280" }} aria-hidden>
            <FiSearch />
          </span>

          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value) setIsOpen(true); // open immediately while typing
            }}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (filtered.length) setIsOpen(true);
            }}
            placeholder={placeholder}
            aria-label="Search recipes"
            style={{ width: "100%", padding: "10px 36px 10px 36px", borderRadius: 8, border: "1px solid #e5e7eb" }}
          />

          {/* clear button inside input (right) */}
          <button
            type="button"
            onClick={() => {
              if (query) {
                clearAndClose();
              } else {
                inputRef.current?.focus();
              }
            }}
            aria-label={query ? "Clear search" : "Focus search"}
            style={{
              position: "absolute",
              right: 8,
              top: "50%",
              transform: "translateY(-50%)",
              padding: 6,
              borderRadius: 6,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "#6b7280",
            }}
          >
            <FiX />
          </button>

          {/* results panel */}
          {isOpen && filtered.length > 0 && (
            <div
              ref={panelRef}
              role="listbox"
              aria-activedescendant={filtered[activeIndex] ? `result-${filtered[activeIndex].id}` : undefined}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                marginTop: 8,
                background: "#fff",
                border: "1px solid rgba(15,23,42,0.06)",
                borderRadius: 8,
                boxShadow: "0 10px 30px rgba(2,6,23,0.08)",
                maxHeight: 320,
                overflow: "auto",
                zIndex: 9999,
              }}
            >
              {filtered.map((item, idx) => (
                <div
                  id={`result-${item.id}`}
                  key={item.id}
                  role="option"
                  aria-selected={idx === activeIndex}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(item);
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  style={{
                    padding: 12,
                    borderBottom: "1px solid rgba(15,23,42,0.04)",
                    background: idx === activeIndex ? "rgba(59,130,246,0.06)" : "transparent",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{highlight(item.title)}</div>
                  {item.description && <div style={{ fontSize: 12, color: "#475569", marginTop: 4 }}>{highlight(item.description)}</div>}
                  {item.category && <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 6 }}>{item.category}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: 8, fontSize: 13, color: "#64748b" }}>
        {query && <span>Showing {filtered.length} result(s) for "{query}"</span>}
      </div>
    </div>
  );
}
