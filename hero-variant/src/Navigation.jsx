import { useEffect, useRef, useState } from "react";
import { ActionButtonUI } from "./components/ActionButton";
import { toggleMode, useMode } from "./theme";
const ActionButton = ActionButtonUI.f;

const sections = [
  "About",
  "Platform",
  "Attack surface",
  "Integrations",
  "Guardrails",
  "Customers",
  "Pricing",
  "FAQ",
];

function Links({ close }) {
  return sections.map((label) => (
    <a
      key={label}
      href={"#" + label.toLowerCase().replace(" ", "-")}
      onClick={close}
    >
      {label}
    </a>
  ));
}

function ThemeSwitch() {
  const light = useMode() === "light";
  const action = light ? "Switch to dark mode" : "Switch to light mode";
  return (
    <button
      type="button"
      className="theme-switch"
      onClick={toggleMode}
      aria-label={action}
      title={action}
    >
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {light ? (
          <path d="M20.8 13.9A9 9 0 0 1 10.1 3.2 9 9 0 1 0 20.8 13.9Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4.25" />
            <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
          </>
        )}
      </svg>
    </button>
  );
}

function Actions() {
  return (
    <>
      <ActionButton label="Sign in" variant="secondary" />
      <ActionButton label="Get Started" />
    </>
  );
}

export function Navigation() {
  const [compact, setCompact] = useState(window.scrollY > 24);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    const scroll = () => setCompact(window.scrollY > 24);
    const desktop = matchMedia("(min-width: 1280px)");
    const close = () => setOpen(false);
    const outside = (e) => {
      if (!nav.current.contains(e.target)) close();
    };
    const escape = (e) => {
      if (e.key === "Escape" && open) {
        close();
        toggle.current.focus();
      }
    };
    window.addEventListener("scroll", scroll, { passive: true });
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <nav
      aria-label="Primary"
      ref={nav}
      className="site-nav"
      data-compact={compact || undefined}
      data-open={open || undefined}
    >
      <a
        className="brand"
        href="#top"
        aria-label="Swarm AI home"
        onClick={() => setOpen(false)}
      >
        <img
          src="assets/brand/swarm-ai-logomark.svg"
          width="26"
          height="26"
          alt=""
        />
        swarm
      </a>
      <div className="site-links">
        <Links />
      </div>
      <div className="nav-tools">
        <ThemeSwitch />
        <div className="nav-actions">
          <Actions />
        </div>
        <button
          className="menu-toggle"
          ref={toggle}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          ) : (
            <img
              src="assets/originkit/hero-26/list.svg"
              width="24"
              height="24"
              alt=""
            />
          )}
        </button>
      </div>
      <div id="mobile-menu" hidden={!open} onClick={() => setOpen(false)}>
        <Links />
        <div className="nav-actions">
          <Actions />
        </div>
      </div>
    </nav>
  );
}
