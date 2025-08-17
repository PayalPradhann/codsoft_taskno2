
document.addEventListener('DOMContentLoaded', () => {
    
    gsap.from('body', {
        duration: 0.8,
        opacity: 0,
        y: 30,
        ease: 'power2.out'
    });

    
    document.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                gsap.to('body', {
                    duration: 0.5,
                    opacity: 0,
                    y: -20,
                    ease: 'power2.in',
                    onComplete: () => {
                        window.location.href = href;
                    }
                });
            });
        }
    });
});
