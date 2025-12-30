import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../styles/confirm.css";

const ConfirmModal = ({ message, onConfirm, onCancel }) => {
  const modalRoot = document.getElementById("modal-root");
  const boxRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        onCancel();
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [onCancel]);

  if (!modalRoot) return null;

  const node = (
    <div className="mp3-backdrop">
      <div ref={boxRef} className="mp3-modal">
        <h3 className="mp3-title">Are you sure?</h3>
        <p className="mp3-message">{message}</p>
        <div className="mp3-actions">
          <button
            type="button"
            className="mp3-btn mp3-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="mp3-btn mp3-primary"
            onClick={onConfirm}
          >
            Yes, proceed
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(node, modalRoot);
};

const ConfirmationDialog = () => {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");

  const handleDeleteClick = () => {
    setOpen(true);
  };

  const handleConfirm = () => {
    setStatus("Action confirmed.");
    setOpen(false);
  };

  const handleCancel = () => {
    setStatus("Action cancelled.");
    setOpen(false);
  };

  return (
    <div className="mp3">
      <button
        type="button"
        className="mp3-open-btn"
        onClick={handleDeleteClick}
      >
        Delete Item
      </button>

      {open && (
        <ConfirmModal
          message="This action cannot be undone. Do you want to continue?"
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}

      {status && <p className="mp3-status">{status}</p>}
    </div>
  );
};

export default ConfirmationDialog;
