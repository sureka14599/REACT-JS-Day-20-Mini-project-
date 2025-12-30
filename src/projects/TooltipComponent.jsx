import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/tooltip.css";

const TooltipPortal = ({ coords, text }) => {
  const tooltipRoot = document.getElementById("tooltip-root");
  if (!tooltipRoot) return null;

  const node = (
    <div className="mp2-tooltip" style={{ left: coords.left, top: coords.top }}>
      {text}
    </div>
  );

  return createPortal(node, tooltipRoot);
};

const TooltipComponent = () => {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ left: 0, top: 0 });

  const handleEnter = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      left: rect.left + rect.width / 2,
      top: rect.top - 8,
    });
    setVisible(true);
  };

  const handleLeave = () => setVisible(false);

  return (
    <div className="mp2">
      <p className="mp2-text">
        Hover over the{" "}
        <span
          className="mp2-highlight"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          highlighted text
        </span>{" "}
        to see the tooltip.
      </p>

      {visible && (
        <TooltipPortal
          coords={coords}
          text="Extra information shown in a tooltip."
        />
      )}
    </div>
  );
};

export default TooltipComponent;
