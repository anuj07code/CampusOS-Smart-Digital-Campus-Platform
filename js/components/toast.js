/**
 * CampusOS - Dynamic Floating Toast Notification Engine
 */
const Toast = {
    show(message, type = "success", duration = 3500) {
        const stack = document.getElementById("toastStack");
        if (!stack) return;

        const toast = document.createElement("div");
        toast.className = `toast toast-${type}`;

        const iconMap = {
            success: "fa-solid fa-circle-check",
            error: "fa-solid fa-circle-xmark",
            info: "fa-solid fa-circle-info"
        };

        toast.innerHTML = `
            <i class="${iconMap[type] || iconMap.info}"></i>
            <span>${message}</span>
        `;

        stack.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(50px)";
            toast.style.transition = "all 0.3s ease";
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
};