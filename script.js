const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

/* OPEN & CLOSE MENU */

menuBtn.onclick = () => {
    navLinks.classList.toggle("active");
};

/* AUTO CLOSE WHEN CLICK NAV LINK */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

/* AUTO CLOSE WHEN CLICK OUTSIDE */

document.addEventListener("click", (e) => {

    if (
        !menuBtn.contains(e.target) &&
        !navLinks.contains(e.target)
    ) {
        navLinks.classList.remove("active");
    }

});

/* LOADER */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition = "0.5s";

});