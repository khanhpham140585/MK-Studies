(() => {
    const existingBackLink = document.querySelector("a.back-home-btn");
    if (existingBackLink) {
        existingBackLink.href = "/portal";
        existingBackLink.setAttribute("aria-label", "Quay lại Portal");
        existingBackLink.innerHTML = '<span aria-hidden="true">←</span> Về Portal';
        return;
    }

    const style = document.createElement("style");
    style.textContent = `
        .portal-back-link {
            position: fixed;
            z-index: 12000;
            top: 14px;
            right: 16px;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            min-height: 40px;
            padding: 0 14px;
            border: 1px solid rgba(24, 36, 58, .12);
            border-radius: 999px;
            background: rgba(255, 255, 255, .96);
            color: #263b70;
            box-shadow: 0 4px 16px rgba(24, 36, 58, .14);
            font: 600 14px/1 "Segoe UI", Arial, sans-serif;
            text-decoration: none;
            touch-action: manipulation;
        }
        .portal-back-link:hover { background: #eef2ff; border-color: #aabaff; }
        .portal-back-link:focus-visible { outline: 3px solid #365be8; outline-offset: 2px; }
        .portal-back-link-sidebar {
            position: static;
            top: auto;
            right: auto;
            flex: 0 0 auto;
            min-height: 32px;
            padding: 0 9px;
            border-radius: 7px;
            box-shadow: none;
            font-size: 12px;
        }
        @media (max-width: 600px) {
            .portal-back-link { top: 10px; right: 10px; min-height: 38px; padding: 0 12px; font-size: 13px; }
        }
    `;
    document.head.appendChild(style);

    const link = document.createElement("a");
    link.className = "portal-back-link";
    link.href = "/portal";
    link.setAttribute("aria-label", "Quay lại Portal");
    link.innerHTML = '<span aria-hidden="true">←</span> Về Portal';

    if (/\/readpdf\/?$/i.test(window.location.pathname)) {
        link.classList.add("portal-back-link-sidebar");
        const learningHeader = document.querySelector(".toolbar-left .toolbar-header");
        if (learningHeader) {
            learningHeader.insertBefore(link, learningHeader.firstChild);
            return;
        }
    }

    document.body.appendChild(link);
})();
