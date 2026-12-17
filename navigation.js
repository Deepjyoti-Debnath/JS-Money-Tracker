const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#site-menu");
const backdrop = document.querySelector(".nav-backdrop");
const mobileViewport = window.matchMedia("(max-width: 600px)");

function setMenuOpen(isOpen, returnFocus) {
    const isMobile = mobileViewport.matches;
    const shouldOpen = isOpen || !isMobile;

    menu.classList.toggle("is-open", shouldOpen);
    document.body.classList.toggle("menu-open", shouldOpen && isMobile);
    menu.setAttribute("aria-hidden", String(!shouldOpen));
    menuButton.setAttribute("aria-expanded", String(shouldOpen));
    menuButton.setAttribute(
        "aria-label",
        shouldOpen ? (isMobile ? "Close menu" : "Menu visible") : "Open menu"
    );
    backdrop.setAttribute("aria-hidden", String(!shouldOpen || !isMobile));

    if (!shouldOpen && returnFocus) {
        menuButton.focus();
    }
}

menuButton.addEventListener("click", function () {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true", false);
});

backdrop.addEventListener("click", function () {
    setMenuOpen(false, true);
});

menu.addEventListener("click", function (event) {
    if (mobileViewport.matches && event.target.closest("a")) {
        setMenuOpen(false, false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mobileViewport.matches && menuButton.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false, true);
    }
});

function handleViewportChange(event) {
    setMenuOpen(!event.matches, false);
}

if (typeof mobileViewport.addEventListener === "function") {
    mobileViewport.addEventListener("change", handleViewportChange);
} else {
    mobileViewport.addListener(handleViewportChange);
}

setMenuOpen(!mobileViewport.matches, false);
