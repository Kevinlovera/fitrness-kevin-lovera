
import React from "react";
import { createRoot } from "react-dom/client";
import { setupWorker } from "msw";
import App from "./App";
import { handlers } from "./mocks";
import "./style.css";

const worker = setupWorker(...handlers);

async function startApp() {
  await worker.start({
    serviceWorker: {
      url: "/mockServiceWorker.js",
    },
    onUnhandledRequest: "bypass",
  });

  createRoot(document.getElementById("root")).render(<App />);
}

startApp().catch(console.error);
