(() => {
    const header = document.querySelector("[data-header]");
    const nav = document.querySelector("[data-nav]");
    const menuButton = document.querySelector("[data-menu-button]");
    const form = document.querySelector("[data-contact-form]");

    const EMAIL_TO = "sparcstdclub@gmail.com";

    const updateYears = () => {
        const year = String(new Date().getFullYear());
        for (const el of document.querySelectorAll("[data-year]")) {
            el.textContent = year;
        }
    };

    const closeMenu = () => {
        if (!nav || !menuButton) return;
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
    };

    const toggleMenu = () => {
        if (!nav || !menuButton) return;
        const isOpen = nav.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    };

    updateYears();

    if (menuButton) {
        menuButton.addEventListener("click", toggleMenu);
    }

    if (nav) {
        nav.addEventListener("click", (e) => {
            const target = e.target;
            if (!(target instanceof HTMLAnchorElement)) return;
            closeMenu();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
    });

    const onResize = () => {
        if (window.matchMedia("(min-width: 721px)").matches) {
            closeMenu();
        }
    };

    window.addEventListener("resize", onResize);

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const data = new FormData(form);
            const name = String(data.get("name") ?? "").trim();
            const subject = String(data.get("subject") ?? "").trim();
            const message = String(data.get("message") ?? "").trim();

            const mailSubject = encodeURIComponent(subject || "SPARC İletişim");
            const bodyLines = [
                `Ad Soyad: ${name}`,
                "",
                message,
                "",
                "—",
                "Bu e-posta SPARC web sitesinden oluşturuldu.",
            ];
            const mailBody = encodeURIComponent(bodyLines.join("\n"));

            window.location.href = `mailto:${encodeURIComponent(EMAIL_TO)}?subject=${mailSubject}&body=${mailBody}`;
        });
    }

    const onScroll = () => {
        if (!header) return;
        const isScrolled = window.scrollY > 8;
        header.style.background = isScrolled ? "rgba(10, 14, 26, 0.72)" : "rgba(10, 14, 26, 0.5)";
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
})();
