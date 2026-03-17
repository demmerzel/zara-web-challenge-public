"use client";
//----------------------------------------------------
import { useEffect, useRef, useState } from "react";
import { ColorOption } from "@/types/product";
import "./css/ColorOptionsLayer.css"
//----------------------------------------------------
type Props = {
  options?: ColorOption[];
  selectedColor: ColorOption | null;
  hoveredColor: ColorOption | null;
  onHover: (option: ColorOption | null) => void;
  onSelect: (option: ColorOption) => void;
};
//----------------------------------------------------
export default function ColorOptionsLayer({
  options,
  selectedColor,
  hoveredColor,
  onHover,
  onSelect,
}: Props) {
  const activeColor = hoveredColor ?? selectedColor;
  const activeLabel = activeColor?.name ?? "";
  const [visibleLabel, setVisibleLabel] = useState(activeLabel);
  const [fadingLabel, setFadingLabel] = useState<string | null>(null);
  const labelTransitionTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (labelTransitionTimeoutRef.current) {
        window.clearTimeout(labelTransitionTimeoutRef.current);
      }
    };
  }, []);

  if (!options?.length) return null;

  function transitionLabel(nextLabel: string) {
    if (nextLabel === visibleLabel) return;

    if (labelTransitionTimeoutRef.current) {
      window.clearTimeout(labelTransitionTimeoutRef.current);
    }

    setFadingLabel(visibleLabel);
    setVisibleLabel(nextLabel);
    labelTransitionTimeoutRef.current = window.setTimeout(() => {
      setFadingLabel(null);
      labelTransitionTimeoutRef.current = null;
    }, 250);
  }

  function handleHover(option: ColorOption | null) {
    onHover(option);
    transitionLabel(option?.name ?? selectedColor?.name ?? "");
  }

  function handleSelect(option: ColorOption) {
    onSelect(option);
    transitionLabel(hoveredColor?.name ?? option.name);
  }

  return (
    <div className="colorOptionsLayer-container">
      <p className="title">
        Color. Pick your favourite.
      </p>

      <div className="colorButtons">
        {options.map((option) => {
          const isSelected = selectedColor?.name === option.name;

          return (
            <button
              key={option.name}
              type="button"
              onMouseEnter={() => handleHover(option)}
              onMouseLeave={() => handleHover(null)}
              onClick={() => handleSelect(option)}
              className={`flex h-6 w-6 items-center justify-center border ${
                isSelected ? "border-black" : "border-gray-300"
              }`}
              aria-label={option.name}
              title={option.name}
            >
              <div
                className="block h-5 w-5"
                style={{ backgroundColor: option.hexCode }}
              />
            </button>
          );
        })}
      </div>

      <div className="colorLabel">
        {fadingLabel ? (
          <span className="colorLabelLayer colorLabelFadeOut">{fadingLabel}</span>
        ) : null}
        <span
          className={`colorLabelLayer ${
            fadingLabel ? "colorLabelFadeIn" : "colorLabelStatic"
          }`}
        >
          {visibleLabel}
        </span>
      </div>
    </div>
  );
}
