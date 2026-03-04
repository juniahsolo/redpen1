document.addEventListener('DOMContentLoaded', () => {
    // Sticky Navbar Logic
    const navbar = document.getElementById('navbar');
    const stickyThreshold = navbar.offsetTop;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > stickyThreshold) {
            navbar.classList.add('stuck');
        } else {
            navbar.classList.remove('stuck');
        }
    });

    // Simple Form Submission Simulation
    const form = document.getElementById('waitlist-form');
    const successMsg = document.getElementById('success-message');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            
            if(input.value) {
                // Simulate API call
                const submitBtn = form.querySelector('button');
                const origText = submitBtn.textContent;
                submitBtn.textContent = 'Joining...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    form.style.display = 'none';
                    successMsg.style.display = 'block';
                }, 1000);
            }
        });
    }

    // Add some dynamic hovering effects to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            // Only apply to cards that don't already have a strong transform (like the rotated hero card)
            if(!card.classList.contains('interactive-card') && !card.classList.contains('stat-card') && !card.classList.contains('feedback-demo')) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; // x position within the element.
                const y = e.clientY - rect.top;  // y position within the element.
                
                // Very subtle tilt
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -2;
                const rotateY = ((x - centerX) / centerX) * 2;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
             if(!card.classList.contains('interactive-card') && !card.classList.contains('stat-card') && !card.classList.contains('feedback-demo')) {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
             }
        });
    });
});
