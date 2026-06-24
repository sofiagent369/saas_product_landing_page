// Accordion functionality for FAQ section with smooth animation
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const answer = question.nextElementSibling;

        // Toggle the active class to control visibility and animation
        item.classList.toggle('active');

        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = null;
        }
    });
});

// Pricing table interactivity
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('click', () => {
        // Remove active class from all cards
        document.querySelectorAll('.pricing-card').forEach(c => c.classList.remove('active'));
        
        // Add active class to the clicked card
        card.classList.add('active');
    });

    card.addEventListener('mouseover', () => {
        card.classList.add('hover');
    });

    card.addEventListener('mouseout', () => {
        card.classList.remove('hover');
    });
});

// CTA buttons animation
document.querySelectorAll('.btn-cta').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.classList.add('hover');
    });

    button.addEventListener('mouseleave', () => {
        button.classList.remove('hover');
    });

    button.addEventListener('focus', () => {
        button.classList.add('focus');
    });

    button.addEventListener('blur', () => {
        button.classList.remove('focus');
    });

    button.addEventListener('click', () => {
        button.classList.add('clicked');
        setTimeout(() => {
            button.classList.remove('clicked');
        }, 300); // Remove clicked class after animation
    });
});