import React from "react";
import ReactDOM from "react-dom/client";

import './index.css';
import App from './App.jsx';

// Importer l'image depuis assets
import anaIcon from "./images/ana.png";

// Ajouter le favicon dynamiquement
const link = document.createElement("link");
link.rel = "icon";
link.type = "image/png";
link.href = anaIcon;
document.head.appendChild(link);

// Rendu de l'application
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);