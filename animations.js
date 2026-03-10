document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a:not([href^="#"])');
    const body = document.querySelector('body');

    body.classList.add('fade-in');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const url = this.href;

            if (url && !url.startsWith('javascript:')) {
                e.preventDefault();

                body.classList.remove('fade-in');
                body.classList.add('fade-out');

                setTimeout(() => {
                    window.location.href = url;
                }, 500);
            }
        });
    });

    /* Mobile Sidebar & Touch Logic */
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    if (hamburger && sidebar && overlay) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            sidebar.classList.toggle('open');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', () => {
            hamburger.classList.remove('active');
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
        });
        
        // Touch Drag to Close
        let touchStartX = 0;
        let touchEndX = 0;
        
        sidebar.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        sidebar.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            if (touchEndX - touchStartX > 50) { // Swiped right
                hamburger.classList.remove('active');
                sidebar.classList.remove('open');
                overlay.classList.remove('active');
            }
        }, { passive: true });
    }
});
