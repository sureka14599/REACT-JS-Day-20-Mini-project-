import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../styles/modal.css";

const Modal = ({ onClose }) => {
  const modalRoot = document.getElementById("modal-root");
  const boxRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [onClose]);

  if (!modalRoot) return null;

  const node = (
    <div className="mp1-backdrop">
      <div ref={boxRef} className="mp1-modal">
        <header className="mp1-header">
          <h3>Modal Popup</h3>
          <button
            type="button"
            className="mp1-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>
        <p className="mp1-body">
          This modal is rendered via a portal. Click outside or use Close to
          dismiss it.
        </p>
        <div className="mp1-footer">
          <button
            type="button"
            className="mp1-btn mp1-secondary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(node, modalRoot);
};

const ModalPopup = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mp1">
      <button
        type="button"
        className="mp1-open-btn"
        onClick={() => setOpen(true)}
      >
        Open Modal
      </button>

      {open && <Modal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default ModalPopup;
