(() => {
  const storageKey = "site-uv-light-found";
  const root = document.documentElement;
  const style = document.createElement("style");

  style.textContent = `
    [data-uv-ink] {
      color: transparent !important;
      -webkit-text-fill-color: transparent !important;
      text-shadow: none !important;
      transition: color 180ms ease;
      user-select: none !important;
      -webkit-user-select: none !important;
    }

    :root[data-uv-light="on"] [data-uv-ink] {
      color: #d7c3ff !important;
      -webkit-text-fill-color: #d7c3ff !important;
      text-shadow: none !important;
      user-select: text !important;
      -webkit-user-select: text !important;
    }

    :root[data-uv-light="on"]::after {
      content: "";
      position: fixed;
      inset: 0;
      z-index: 2147483645;
      background: rgba(112, 52, 220, 0.18);
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  const initialize = () => {
    const pickup = document.getElementById("uv-pickup");
    const hiddenElements = Array.from(document.querySelectorAll("[data-uv-hide]"), element => ({
      element,
      display: element.style.getPropertyValue("display"),
      priority: element.style.getPropertyPriority("display")
    }));

    const isSpooky = () => {
      if (window.__siteSeason) {
        return root.dataset.season === "spooky";
      }

      return root.dataset.season === "spooky" || new Date().getMonth() === 9;
    };

    const hasLight = () => sessionStorage.getItem(storageKey) === "true";

    const update = () => {
      const spooky = isSpooky();

      if (pickup) {
        pickup.hidden = !spooky || hasLight();
      }

      if (!spooky) {
        root.removeAttribute("data-uv-light");
      }

      const revealHidden = spooky && hasLight() && root.dataset.uvLight === "on";
      hiddenElements.forEach(({ element, display, priority }) => {
        if (revealHidden) {
          if (display) {
            element.style.setProperty("display", display, priority);
          } else {
            element.style.removeProperty("display");
          }
        } else {
          element.style.setProperty("display", "none", "important");
        }
      });
    };

    if (pickup) {
      pickup.addEventListener("click", () => {
        if (!isSpooky()) return;
        sessionStorage.setItem(storageKey, "true");
        update();
      });
    }

    window.addEventListener("keydown", event => {
      if (event.key.toLowerCase() !== "f" || event.repeat ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      const target = event.target;
      if (target instanceof HTMLElement &&
          (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) {
        return;
      }

      if (!isSpooky() || !hasLight()) return;

      event.preventDefault();
      if (root.dataset.uvLight === "on") {
        root.removeAttribute("data-uv-light");
      } else {
        root.dataset.uvLight = "on";
      }
      update();
    });

    window.addEventListener("site-season-change", update);
    update();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
