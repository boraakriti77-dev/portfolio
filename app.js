// Select videos safely
const videos = [
    document.getElementById("projectVideo1"),
    document.getElementById("projectVideo2"),
    document.getElementById("projectVideo3")
];

// Sidebar elements
const sideBar = document.querySelector(".sidebar");
const menu = document.querySelector(".menu-icon");
const closeIcon = document.querySelector(".close-icon");

// Handle hover sign dynamically per video container
videos.forEach((video) => {
    if (!video) return; // Skip if video not found

    // Find hover sign inside the same project card
    const hoverSign = video.closest(".project-card")?.querySelector(".hover-sign");

    video.addEventListener("mouseover", () => {
        video.play();
        if (hoverSign) hoverSign.classList.add("active");
    });

    video.addEventListener("mouseout", () => {
        video.pause();
        if (hoverSign) hoverSign.classList.remove("active");
    });
});

// Sidebar toggle
if (menu && sideBar) {
    menu.addEventListener("click", () => {
        sideBar.classList.add("open-sidebar");
        sideBar.classList.remove("close-sidebar");
    });
}

if (closeIcon && sideBar) {
    closeIcon.addEventListener("click", () => {
        sideBar.classList.remove("open-sidebar");
        sideBar.classList.add("close-sidebar");
    });
}
