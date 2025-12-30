import React from "react";
import ModalPopup from "./projects/ModalPopup.jsx";
import TooltipComponent from "./projects/TooltipComponent.jsx";
import ConfirmationDialog from "./projects/ConfirmationDialog.jsx";
import ImageLightbox from "./projects/ImageLightbox.jsx";

const App = () => {
  return (
    <div className="app-container">
      <header>
        <h1>Mini Projects – React Portals</h1>
        <p className="app-subtitle">
          Modal popup, tooltip, confirmation dialog, and image lightbox using
          portals.
        </p>
      </header>

      <div className="grid">
        <section className="card">
          <div className="card-head">
            <h2 style={{ fontSize: "1rem" }}>Mini Project 1: Modal Popup</h2>
            <span className="badge">MP1</span>
          </div>
          <p className="card-desc">
            Opens on button click and closes on outside click or close button.
          </p>
          <ModalPopup />
        </section>

        <section className="card">
          <div className="card-head">
            <h2 style={{ fontSize: "1rem" }}>Mini Project 2: Tooltip</h2>
            <span className="badge">MP2</span>
          </div>
          <p className="card-desc">
            Shows extra information when hovering over highlighted text.
          </p>
          <TooltipComponent />
        </section>

        <section className="card">
          <div className="card-head">
            <h2 style={{ fontSize: "1rem" }}>Mini Project 3: Confirm</h2>
            <span className="badge">MP3</span>
          </div>
          <p className="card-desc">
            Asks user to confirm before performing an action.
          </p>
          <ConfirmationDialog />
        </section>

        <section className="card">
          <div className="card-head">
            <h2 style={{ fontSize: "1rem" }}>Mini Project 4: Lightbox</h2>
            <span className="badge">MP4</span>
          </div>
          <p className="card-desc">
            Click an image to open it fullscreen in a lightbox.
          </p>
          <ImageLightbox />
        </section>
      </div>
    </div>
  );
};

export default App;
