document.addEventListener("DOMContentLoaded", function() {
    // 1. Get the current page filename (e.g., admin_templates.html)
    const currentPath = window.location.pathname.split("/").pop();

    // 2. Select all navigation links
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        // 3. Remove 'active' from all links first to be safe
        link.classList.remove("active");

        // 4. If the link's href matches the current path, add 'active'
        if (link.getAttribute("href").includes(currentPath)) {
            link.classList.add("active");
        }
    });
});