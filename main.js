document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            document.body.classList.toggle('nav-open');
        });
    }

    // Close menu when a link is clicked
    if (navLinks) {
        navLinks.addEventListener('click', () => {
            document.body.classList.remove('nav-open');
        });
    }
});