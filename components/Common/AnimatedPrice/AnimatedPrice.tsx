"use client";
//----------------------------------------------------
import { useEffect, useRef, useState } from "react";
import Price from "@/components/Common/Price/Price";
import "./css/AnimatedPrice.css"
//----------------------------------------------------
type Props = {
  value: number;
  prefix?: string;
};
//----------------------------------------------------
export default function AnimatedPrice({
  value,
  prefix,
}: Props) {
  const [visibleValue, setVisibleValue] = useState(value);
  const [fadingValue, setFadingValue] = useState<number | null>(null);
  const transitionTimeoutRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }

      if (transitionTimeoutRef.current) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (value === visibleValue) return;

    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }

    if (transitionTimeoutRef.current) {
      window.clearTimeout(transitionTimeoutRef.current);
    }

    animationFrameRef.current = window.requestAnimationFrame(() => {
      setFadingValue(visibleValue);
      setVisibleValue(value);

      transitionTimeoutRef.current = window.setTimeout(() => {
        setFadingValue(null);
        transitionTimeoutRef.current = null;
      }, 250);

      animationFrameRef.current = null;
    });

    return () => {
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [value, visibleValue]);

  function priceNode(currentValue: number) {
    return (
      <div className="animatedPrice">
        {prefix ? <span>{prefix}</span> : null}
        <Price value={currentValue} />
      </div>
    );
  }

  return (
    <div className="animatedPrice-container">
      {fadingValue !== null && (
        <span className="priceLabelLayer priceLabelFadeOut" aria-hidden="true">
          {priceNode(fadingValue)}
        </span>
      )}
      <span
        className={`priceLabelLayer ${
          fadingValue ? "priceLabelFadeIn" : "priceLabelStatic"
        }`}
      >
        {priceNode(visibleValue)}
      </span>
    </div>
  );
}
