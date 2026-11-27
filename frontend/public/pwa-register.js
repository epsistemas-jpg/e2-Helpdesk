(() => {
    if (!("serviceWorker" in navigator)) return;

    const showUpdateNotice = () => {
        if (document.querySelector("#pwaUpdateNotice")) return;
        const notice = document.createElement("div");
        notice.id = "pwaUpdateNotice";
        notice.setAttribute("role", "status");
        notice.setAttribute("aria-live", "polite");
        const bottom = window.matchMedia("(max-width: 820px)").matches ? "calc(86px + env(safe-area-inset-bottom))" : "16px";
        notice.style.cssText = `position:fixed;right:16px;bottom:${bottom};z-index:100000;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 32px);padding:12px 14px;border:1px solid #c7d2fe;border-radius:12px;background:#fff;color:#1e293b;box-shadow:0 12px 28px rgba(15,23,42,.18);font:600 13px/1.3 system-ui,sans-serif`;
        const text = document.createElement("span");
        text.textContent = "Hay una nueva versión disponible.";
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Actualizar";
        button.style.cssText = "border:0;border-radius:8px;padding:8px 10px;background:#4f46e5;color:#fff;font:700 12px system-ui,sans-serif;cursor:pointer";
        button.addEventListener("click", () => window.location.reload());
        notice.append(text, button);
        document.body.appendChild(notice);
    };

    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js", { scope: "/" })
            .then(registration => {
                registration.update();
                registration.addEventListener("updatefound", () => {
                    const worker = registration.installing;
                    worker?.addEventListener("statechange", () => {
                        if (worker.state === "installed" && navigator.serviceWorker.controller) showUpdateNotice();
                    });
                });
            })
            .catch(error => console.warn("PWA no disponible en este navegador:", error.message));
    });
})();
