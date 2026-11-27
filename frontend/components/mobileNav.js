import { goTo } from "../utils/router.js";
import { Storage } from "../utils/storage.js";

const MOBILE_MENU = [
    { id: "dashboard", title: "Inicio", icon: "bi-grid-1x2-fill", page: "/pages/dashboard/dashboard.html", roles: ["employee", "support", "admin"] },
    { id: "create-ticket", title: "Crear", icon: "bi-plus-circle-fill", page: "/pages/tickets/createTicket.html", roles: ["employee", "support", "admin"] },
    { id: "tickets", title: "Tickets", icon: "bi-ticket-perforated-fill", page: "/pages/tickets/tickets.html", roles: ["employee", "support", "admin"] },
    { id: "reports", title: "Reportes", icon: "bi-bar-chart-fill", page: "/pages/reports/reports.html", roles: ["support", "admin"] },
    { id: "users", title: "Usuarios", icon: "bi-people-fill", page: "/pages/users/users.html", roles: ["admin"] },
    { id: "settings", title: "Ajustes", icon: "bi-gear-fill", page: "/pages/settings/settings.html", roles: ["admin"] }
];

export function MobileNav(active) {
    const role = Storage.getUser()?.role || "employee";
    const items = MOBILE_MENU
        .filter(item => item.roles.includes(role))
        .map(item => `
            <a class="mobile-nav-item ${active === item.id ? "active" : ""}" href="${item.page}" data-mobile-page="${item.page}" aria-current="${active === item.id ? "page" : "false"}">
                <i class="bi ${item.icon}" aria-hidden="true"></i>
                <span>${item.title}</span>
            </a>
        `).join("");

    return `<nav class="mobile-nav" aria-label="Navegación móvil">${items}</nav>`;
}

export function initMobileNav() {
    document.querySelectorAll("[data-mobile-page]").forEach(item => {
        item.addEventListener("click", event => {
            event.preventDefault();
            goTo(item.dataset.mobilePage);
        });
    });
}
