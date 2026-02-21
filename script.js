document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scroll for "Back to top"
    document.getElementById('scrollToTop').addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Alert for Buttons
    document.querySelectorAll('.btn-read').forEach(btn => {
        btn.addEventListener('click', () => {
            alert("Learning resource for this technology will be available shortly.");
        });
    });
});