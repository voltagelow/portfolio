import React, { useEffect, useState } from "react";

const AnimatedCursor = ({ innerSize = 8, outerSize = 24, color = "139, 92, 246" }) => {
  const [position, setPosition] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const handleMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY, visible: true });
    };
    const handleLeave = () => setPosition((current) => ({ ...current, visible: false }));

    document.body.classList.add("custom-cursor-enabled");
    window.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerleave", handleLeave);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  if (!position.visible) return null;

  const cursorStyle = {
    position: "fixed",
    left: position.x,
    top: position.y,
    pointerEvents: "none",
    borderRadius: "50%",
    zIndex: 999999,
    transform: "translate(-50%, -50%)",
  };

  return (
    <>
      <span aria-hidden="true" style={{
        ...cursorStyle,
        width: outerSize,
        height: outerSize,
        border: `1px solid rgba(${color}, .7)`,
        transition: "width .2s ease, height .2s ease",
      }} />
      <span aria-hidden="true" style={{
        ...cursorStyle,
        width: innerSize,
        height: innerSize,
        background: `rgba(${color}, .85)`,
      }} />
    </>
  );
};

export default AnimatedCursor;
