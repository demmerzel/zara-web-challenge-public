"use client";
//----------------------------------------------------
import { useEffect, useRef, useState } from "react";
import "./css/SearchInput.css"
//----------------------------------------------------
type Props = {
  initialValue?: string;
  delay?: number;
  onSearch: (value: string) => void;
};
//----------------------------------------------------
export default function SearchInput({
  initialValue = "",
  delay = 500,
  onSearch,
}: Props) {
  const [value, setValue] = useState(initialValue);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isFirstRender = useRef(true);

  const triggerSearch = (nextValue: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    onSearch(nextValue.trim());
  };

  const clearSearch = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setValue("");
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      onSearch(value.trim());
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, delay, onSearch]);

  return (
    <div className="searchInput-container">
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>

      <input
        id="product-search"
        type="text"
        value={value}
        placeholder="Search for a smartphone..."
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            triggerSearch(value);
          }
        }}
        className="searchInput-input"
      />

      {value && (
        <button
          type="button"
          onClick={clearSearch}
          className="searchInput-button"
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}