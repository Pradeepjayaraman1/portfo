document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li a'); // Select anchor tags

    // Toggle Nav
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');

        // Animate Links (keep existing animation logic if desired, or simplify)
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.5}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });

    // Close nav when a link is clicked (for mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default jump
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile nav after clicking link
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
                navLinks.forEach(link => {
                    link.style.animation = ''; // Reset animation when closing
                });
            }
        });
    });

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('section'); // Select all sections for revealing

    const options = {
        threshold: 0.15 // Adjust as needed, percentage of element visible to trigger
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal'); // Add reveal for initial state if not present
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Uncomment to animate only once
            } else {
                entry.target.classList.remove('active'); // Remove active if out of view to re-trigger on scroll back
            }
        });
    }, options);

    revealElements.forEach(element => {
        element.classList.add('reveal'); // Add the base reveal class to all sections
        observer.observe(element);
    });
});

// WhatsApp Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        const whatsappNumber = '919655900911'; // Include country code
        const prefilledMessage = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Message: ${message}`
        );

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;
        window.location.href = whatsappUrl;
    });
}