(() => {
  const validModes = ["normal", "spooky", "christmas"];

  const automaticMode = () => {
    const month = new Date().getMonth();
    if (month === 9) return "spooky";
    if (month === 11) return "christmas";
    return "normal";
  };

  const applyMode = mode => {
    if (mode === "normal") {
      document.documentElement.removeAttribute("data-season");
    } else {
      document.documentElement.dataset.season = mode;
    }

    window.dispatchEvent(new CustomEvent("site-season-change"));
  };

  applyMode(automaticMode());

  Object.defineProperty(window, "__siteSeason", {
    enumerable: false,
    value: Object.freeze({
      force(mode) {
        if (!validModes.includes(mode)) {
          throw new TypeError(`Invalid seasonal mode: ${mode}`);
        }

        applyMode(mode);
      },
      reset() {
        applyMode(automaticMode());
      }
    })
  });
})();
