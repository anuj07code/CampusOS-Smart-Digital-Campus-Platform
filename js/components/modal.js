/**
 * CampusOS - Universal Modal System
 */
const Modal = {
    init() {
        const backdrop = document.getElementById("universalModalBackdrop");
        const closeBtn = document.getElementById("universalModalClose");

        if (closeBtn && backdrop) {
            closeBtn.addEventListener("click", () => this.close());
            backdrop.addEventListener("click", (e) => {
                if (e.target === backdrop) this.close();
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") this.close();
        });
    },

    open(htmlContent) {
        const backdrop = document.getElementById("universalModalBackdrop");
        const body = document.getElementById("universalModalBody");
        if (body && backdrop) {
            body.innerHTML = htmlContent;
            backdrop.classList.add("open");
        }
    },

    close() {
        const backdrop = document.getElementById("universalModalBackdrop");
        if (backdrop) backdrop.classList.remove("open");
    }
};