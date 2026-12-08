// Home page: the pause buttons. The hero's button pauses its own animation; the one under the features
// pauses every animated card in that section.
(() => {
    document.querySelectorAll(".v7-pause").forEach((btn) => {
        const own = btn.closest("[data-paused]");
        const areas = own ? [own] : [...btn.closest("section").querySelectorAll("[data-paused]")];
        btn.addEventListener("click", () => {
            const paused = btn.getAttribute("aria-pressed") !== "true";
            areas.forEach((area) => { area.dataset.paused = String(paused); });
            btn.setAttribute("aria-pressed", String(paused));
            btn.textContent = paused ? "Play animation" : "Pause animation";
        });
    });
})();
