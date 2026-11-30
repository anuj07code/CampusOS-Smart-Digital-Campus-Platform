/**
 * CampusOS - Dark/Light Theme Controller
 */
const ThemeManager = {
    init() {
        const savedTheme = localStorage.getItem("campus_theme") || "dark";
        this.applyTheme(savedTheme);

        const toggleBtn = document.getElementById("themeToggleBtn");
        if (toggleBtn) {
            toggleBtn.addEventListener("click", () => {
                const current = document.documentElement.getAttribute("data-theme") || "dark";
                const nextTheme = current === "dark" ? "light" : "dark";
                this.applyTheme(nextTheme);
            });
        }
    },

    applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("campus_theme", theme);

        const icon = document.getElementById("themeIcon");
        if (icon) {
            icon.className = theme === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
        }
    }
};