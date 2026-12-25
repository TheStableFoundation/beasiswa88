import { useEffect, useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { openUrl } from "@tauri-apps/plugin-opener";
import { useAccount } from "../context/AccountContext";

type NavItem = {
  to: string;
  label: string;
  icon: ReactNode;
};

const navItems: NavItem[] = [
  {
    to: "/",
    label: "Beranda",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1v-8.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    to: "/chat",
    label: "Chat",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6 18.5 3.5 20V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8l-2 2.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    to: "/profile",
    label: "Akun",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle
          cx="12"
          cy="8"
          r="3.75"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M5 19c1.4-3 4-4.5 7-4.5s5.6 1.5 7 4.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function useKeyboardVisible() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;

    // When the keyboard opens on iOS, visualViewport.height shrinks
    // while window.innerHeight stays the same.
    const threshold = 100;
    function onResize() {
      setVisible(window.innerHeight - vv!.height > threshold);
    }

    vv.addEventListener("resize", onResize);
    return () => vv.removeEventListener("resize", onResize);
  }, []);

  return visible;
}

export default function Navbar() {
  const { loggedIn, user } = useAccount();
  const keyboardVisible = useKeyboardVisible();

  return (
    <>
      <header className="topbar">
        <div className="topbar__inner">
          <div className="brand brand--app">
            <span className="brand__symbol" aria-hidden="true">
              <span className="brand__symbol-ring brand__symbol-ring--orange" />
              <span className="brand__symbol-ring brand__symbol-ring--light" />
              <span className="brand__symbol-spark" />
            </span>

            <div className="brand__meta">
              <span className="brand__title">Beasiswa88</span>
            </div>
          </div>

          <div className="topbar__meta">
            <div className="topbar__status">
              <span className="status-dot" />
              <span>{loggedIn && user ? user.email : "Mode tamu"}</span>
            </div>

            <button
              type="button"
              className="button-quiet button-quiet--icon"
              onClick={() =>
                void openUrl("https://www.facebook.com/beasiswa88")
              }
              aria-label="Buka Facebook Beasiswa88"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="button-quiet__icon"
              >
                <circle cx="12" cy="12" r="7" fill="currentColor" />
              </svg>
              <span className="button-quiet__label">Facebook</span>
            </button>
          </div>
        </div>
      </header>

      <nav
        className="tabbar"
        aria-label="Navigasi utama"
        style={keyboardVisible ? { display: "none" } : undefined}
      >
        <div className="tabbar__inner">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "tabbar__link tabbar__link--active" : "tabbar__link"
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
