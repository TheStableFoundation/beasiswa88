import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AccountProvider } from "./context/AccountContext";
import "./index.css";

type TauriWindow = Window & {
  __TAURI__?: unknown;
  __TAURI_INTERNALS__?: unknown;
};

function detectIosDevice() {
  const userAgent = navigator.userAgent;
  const touchMac =
    userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1;

  return /iPad|iPhone|iPod/.test(userAgent) || touchMac;
}

function detectTauriRuntime(windowObject: TauriWindow) {
  return Boolean(windowObject.__TAURI__ || windowObject.__TAURI_INTERNALS__);
}

function applyPlatformClasses() {
  const isIosDevice = detectIosDevice();
  const isTauriRuntime = detectTauriRuntime(window as TauriWindow);

  document.documentElement.lang = "id";
  document.documentElement.dataset.platform = isIosDevice ? "ios" : "other";
  document.body.dataset.platform = isIosDevice ? "ios" : "other";
  document.body.dataset.runtime = isTauriRuntime ? "tauri" : "browser";

  document.body.classList.toggle(
    "platform-ios",
    isIosDevice && isTauriRuntime,
  );
}

applyPlatformClasses();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <AccountProvider>
        <App />
      </AccountProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
