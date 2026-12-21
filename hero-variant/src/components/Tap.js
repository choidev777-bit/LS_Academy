// UI component adapted from the public Swarm AI demo.
export let TapUI;
window.addEventListener("keydown", () => void 0, !0), window.addEventListener("pointerdown", () => void 0, !0), TapUI = {
  "f": () => {
    window.dispatchEvent(new Event("detent:tap"));
  }
};
