// Wait for the HTML page to load completely before running scripts
document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const desktopNav = document.querySelector('.desktop-nav');

    if (mobileBtn && desktopNav) {
        // Toggle menu when clicking the hamburger icon
        mobileBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevents the click from immediately bubbling to the document
            desktopNav.classList.toggle('active');
        });

        // Close the menu if the user clicks anywhere else on the screen
        document.addEventListener('click', (e) => {
            if (desktopNav.classList.contains('active') && !desktopNav.contains(e.target)) {
                desktopNav.classList.remove('active');
            }
        });

        // Close the menu if the user scrolls (good for UX)
        window.addEventListener('scroll', () => {
            if (desktopNav.classList.contains('active')) {
                desktopNav.classList.remove('active');
            }
        });
    }
});