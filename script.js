// SWAYAM Platform Interactivity

document.addEventListener('DOMContentLoaded', () => {
    
    // Feature box hover/click interactions for 'Why Choose Us' section
    const featureBoxes = document.querySelectorAll('.feature-box');
    
    featureBoxes.forEach(box => {
        box.addEventListener('mouseenter', () => {
            // Remove active class from all
            featureBoxes.forEach(b => b.classList.remove('active'));
            // Add active class to hovered
            box.classList.add('active');
        });
    });

    // Smooth scroll for anchors (if any were added)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add a simple scroll animation class to header
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
            header.style.padding = '15px 0';
        }
    });
});

// Mock functions for buttons
function openLogin() {
    alert("Login modal would open here. (Frontend demo)");
}

function openRegister() {
    alert("Registration modal would open here. (Frontend demo)");
}
