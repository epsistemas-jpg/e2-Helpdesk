(() => {
    if (!("serviceWorker" in navigator)) return;

    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js", { scope: "/" })
            .catch(error => console.warn("PWA no disponible en este navegador:", error.message));
    });
})();
