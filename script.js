// JavaScript for Page Transitions and Header/Footer Control
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    const targetPage = document.getElementById(pageId);
    const header = document.getElementById('main-header');
    const footer = document.getElementById('main-footer');

    // Hide all currently active pages with a fade out effect
    pages.forEach(page => {
        if (page.classList.contains('active')) {
            page.style.animation = 'fadeOut 0.3s ease-out forwards';

            setTimeout(() => {
                page.classList.remove('active');
                page.style.animation = ''; // Clear animation style
            }, 300);
        }
    });

    // Show the target page with a fade in effect
    if (targetPage) {
        setTimeout(() => {
            targetPage.classList.add('active');
            targetPage.style.animation = 'fadeIn 0.5s ease-in';
        }, 300);

        // Reveal Header and Footer when any main section is shown
        if (['home', 'photos', 'letter'].includes(pageId)) {
            header.style.display = 'block';
            footer.style.display = 'block';
        } else {
            // Keep header/footer hidden during the question flow
            header.style.display = 'none';
            footer.style.display = 'none';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Floating Hearts Setup
    document.querySelectorAll('.heart').forEach((heart) => {
        // Set random horizontal position and timing
        heart.style.setProperty('--x', Math.random());
        heart.style.animationDuration = `${8 + Math.random() * 4}s`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
    });

    // Fix: Explicitly add 'active' class to the initial page
    const initialPage = document.getElementById('question-flower');
    if (initialPage) {
        initialPage.classList.add('active');
        initialPage.style.animation = 'fadeIn 0.5s ease-in';
    }
});