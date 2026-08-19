(() => {
    "use strict";

    const header = document.querySelector("[data-header]");
    const nav = document.querySelector("[data-nav]");
    const navToggle = document.querySelector("[data-nav-toggle]");
    const year = document.querySelector("[data-current-year]");

    const setHeaderState = () => {
        header?.classList.toggle("scrolled", window.scrollY > 20);
    };

    const closeNavigation = () => {
        if (!nav || !navToggle) {
            return;
        }

        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");
    };

    const toggleNavigation = () => {
        if (!nav || !navToggle) {
            return;
        }

        const isOpen = nav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        document.body.classList.toggle("menu-open", isOpen);
    };

    navToggle?.addEventListener("click", toggleNavigation);

    nav?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) {
            closeNavigation();
        }
    });

    window.addEventListener("scroll", setHeaderState, { passive: true });
    setHeaderState();

    if (year) {
        year.textContent = String(new Date().getFullYear());
    }

    const codeShowcase = document.querySelector("[data-code-showcase]");
    const codeTabs = [...document.querySelectorAll("[data-code-tab]")];
    const codePanels = [...document.querySelectorAll("[data-code-panel]")];
    const codeTitle = codeShowcase?.querySelector(".window-title [data-code-title]");
    const codePath = codeShowcase?.querySelector("[data-code-path]");
    const codePrinciple = codeShowcase?.querySelector(".code-editor-meta [data-code-principle]");

    const activateCodeTab = (tab, shouldFocus = false) => {
        const tabId = tab.dataset.codeTab;

        codeTabs.forEach((item) => {
            const isActive = item === tab;
            item.classList.toggle("is-active", isActive);
            item.setAttribute("aria-selected", String(isActive));
            item.tabIndex = isActive ? 0 : -1;
        });

        codePanels.forEach((panel) => {
            const isActive = panel.dataset.codePanel === tabId;
            panel.classList.toggle("is-active", isActive);
            panel.hidden = !isActive;
        });

        const title = tab.dataset.codeTitle || "Code example";
        const principle = tab.dataset.codePrinciple || "SOLID · readable architecture";
        if (codeTitle) {
            codeTitle.textContent = title;
        }
        if (codePath) {
            codePath.textContent = title;
        }
        if (codePrinciple) {
            codePrinciple.textContent = principle;
        }
        if (shouldFocus) {
            tab.focus();
        }
    };

    codeTabs.forEach((tab, index) => {
        tab.addEventListener("click", () => activateCodeTab(tab));
        tab.addEventListener("keydown", (event) => {
            if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) {
                return;
            }

            event.preventDefault();
            const direction = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1;
            const nextIndex = (index + direction + codeTabs.length) % codeTabs.length;
            activateCodeTab(codeTabs[nextIndex], true);
        });
    });

    if (codeTabs.length > 0) {
        activateCodeTab(codeTabs[0]);
    }

    const revealElements = document.querySelectorAll(".reveal");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach((element) => element.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
        });
    }, {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.12
    });

    revealElements.forEach((element) => observer.observe(element));
})();
