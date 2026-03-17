"use client";
//----------------------------------------------------
import { useRef } from "react";
//----------------------------------------------------
type Props = {
  children: React.ReactNode;
  className?: string;
};
//----------------------------------------------------
export default function DragScroll({
  children,
  className = "",
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isPointerDown = useRef(false);
  const isDragging = useRef(false);
  const didDrag = useRef(false);

  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  const DRAG_THRESHOLD = 8;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    isPointerDown.current = true;
    isDragging.current = false;
    didDrag.current = false;

    startX.current = e.clientX;
    startScrollLeft.current = container.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container || !isPointerDown.current) return;

    const deltaX = e.clientX - startX.current;

    if (Math.abs(deltaX) > DRAG_THRESHOLD) {
      isDragging.current = true;
      didDrag.current = true;
    }

    if (!isDragging.current) return;

    e.preventDefault();
    container.scrollLeft = startScrollLeft.current - deltaX;
  };

  const endDrag = () => {
    isPointerDown.current = false;
    isDragging.current = false;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (didDrag.current) {
      e.preventDefault();
      e.stopPropagation();
      didDrag.current = false;
    }
  };

  return (
    <div
      ref={containerRef}
      className={className}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      onClickCapture={handleClickCapture}
    >
      {children}
    </div>
  );
}