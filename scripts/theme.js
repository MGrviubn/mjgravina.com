(() => {
    const key = "portfolio-theme";
    const themes = ["default", "light", "dark"];
    const root = document.documentElement;
    let selected = "default";
    try {
        const saved = localStorage.getItem(key);
        if (themes.includes(saved)) selected = saved;
    } catch {
        // The selector still works for this page when browser storage is blocked.
    }
    root.dataset.theme = selected;

    document.addEventListener("DOMContentLoaded", () => {
        const selector = document.querySelector("#site-theme");
        if (!selector) return;
        selector.value = selected;
        selector.parentElement.hidden = false;
        selector.addEventListener("change", () => {
            root.dataset.theme = selector.value;
            try {
                localStorage.setItem(key, selector.value);
            } catch {
                // Keep the theme active for the current page.
            }
        });
    });
})();
