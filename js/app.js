/**
 * CampusOS - Main Application Controller & View Switcher
 */
const CampusApp = {
    init() {
        // Initialize Theme, Modals, and Clock
        ThemeManager.init();
        Modal.init();
        Palette.init();
        Enhance.init();
        this.startLiveClock();
        this.setupNavigation();
        this.setupRoleSimulator();
        this.setupNotificationsDropdown();
        this.setupEmergencyTicker();
        this.setupMobileMenu();

        // Render Initial Dashboard
        this.renderCurrentView();

        console.log("🚀 CampusOS Enterprise Smart Digital Platform Initialized Successfully.");
    },

    // View Navigation Router
    switchView(viewName) {
        CampusState.currentView = viewName;

        // Update Active Nav Item
        document.querySelectorAll(".nav-item").forEach(item => {
            if (item.getAttribute("data-view") === viewName) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        // Close Mobile Sidebar if Open
        const sidebar = document.getElementById("sidebar");
        if (sidebar) sidebar.classList.remove("open");

        this.renderCurrentView();
    },

    renderCurrentView() {
        const contentArea = document.getElementById("contentArea");
        if (!contentArea) return;

        switch (CampusState.currentView) {
            case "dashboard":
                contentArea.innerHTML = DashboardModule.render();
                break;
            case "academics":
                contentArea.innerHTML = AcademicsModule.render();
                break;
            case "placement":
                contentArea.innerHTML = PlacementModule.render();
                break;
            case "events":
                contentArea.innerHTML = EventsModule.render();
                break;
            case "lostFound":
                contentArea.innerHTML = LostFoundModule.render();
                break;
            case "notices":
                contentArea.innerHTML = NoticesModule.render();
                break;
            case "aiAssistant":
                contentArea.innerHTML = AiAssistantModule.render();
                break;
            case "studyHub":
                contentArea.innerHTML = StudyHub.render();
                StudyHub.after();
                break;
            case "smartCampus":
                contentArea.innerHTML = SmartCampusModule.render();
                SmartCampusModule.init();
                break;
            default:
                contentArea.innerHTML = DashboardModule.render();
        }
        Enhance.apply();
    },

    setupNavigation() {
        document.querySelectorAll(".nav-item").forEach(item => {
            item.addEventListener("click", () => {
                const targetView = item.getAttribute("data-view");
                if (targetView) this.switchView(targetView);
            });
        });

        // Topbar AI Quick Button
        const navbarAiBtn = document.getElementById("navbarAiBtn");
        if (navbarAiBtn) {
            navbarAiBtn.addEventListener("click", () => this.switchView("aiAssistant"));
        }
    },

    setupRoleSimulator() {
        const selector = document.getElementById("roleSelector");
        const desc = document.getElementById("roleDescription");

        if (selector) {
            selector.value = CampusState.currentRole;
            selector.addEventListener("change", (e) => {
                const newRole = e.target.value;
                CampusState.setRole(newRole);

                const descriptions = {
                    student: "Full access to courses, attendance, placements, and club passes.",
                    faculty: "Can upload notes, manage assignments, and update student attendance.",
                    placement: "Can schedule recruitment drives, review student ATS scores, and shortlists.",
                    admin: "Full campus-wide control, broadcast emergency alerts, manage RBAC."
                };

                if (desc) desc.textContent = descriptions[newRole] || "";
                Toast.show(`Role switched to ${newRole.toUpperCase()} mode!`, "info");
                this.renderCurrentView();
            });
        }
    },

    setupNotificationsDropdown() {
        const notifBtn = document.getElementById("notifBtn");
        const notifMenu = document.getElementById("notifMenu");
        const notifList = document.getElementById("notifList");

        if (notifBtn && notifMenu) {
            notifBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                notifMenu.classList.toggle("show");
            });

            document.addEventListener("click", () => {
                notifMenu.classList.remove("show");
            });
        }

        if (notifList) {
            notifList.innerHTML = CampusState.data.notifications.map(n => `
                <div class="notif-item ${n.unread ? 'unread' : ''}">
                    <div class="notif-icon" style="background: var(--primary-light); color: var(--primary);">
                        <i class="fa-solid fa-bell"></i>
                    </div>
                    <div class="notif-text">
                        <h5>${n.title}</h5>
                        <p>${n.desc}</p>
                    </div>
                </div>
            `).join('');
        }
    },

    setupEmergencyTicker() {
        const closeBtn = document.getElementById("closeTickerBtn");
        const ticker = document.getElementById("broadcastTicker");
        if (closeBtn && ticker) {
            closeBtn.addEventListener("click", () => {
                ticker.classList.add("hidden");
            });
        }
    },

    setupMobileMenu() {
        const menuBtn = document.getElementById("mobileMenuBtn");
        const closeBtn = document.getElementById("mobileSidebarClose");
        const sidebar = document.getElementById("sidebar");

        if (menuBtn && sidebar) {
            menuBtn.addEventListener("click", () => sidebar.classList.add("open"));
        }
        if (closeBtn && sidebar) {
            closeBtn.addEventListener("click", () => sidebar.classList.remove("open"));
        }
    },

    startLiveClock() {
        const update = () => {
            const now = new Date();
            const timeEl = document.getElementById("liveTime");
            const dateEl = document.getElementById("liveDate");

            if (timeEl) {
                timeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            }
            if (dateEl) {
                dateEl.textContent = now.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });
            }
        };
        update();
        setInterval(update, 1000);
    }
};

// Bootstrap App on Window Load
window.addEventListener("DOMContentLoaded", () => {
    CampusApp.init();
});