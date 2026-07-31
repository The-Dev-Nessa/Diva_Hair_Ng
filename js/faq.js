/**
 * Interactive Accordion Controller for FAQ Section
 */
document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all active items
      faqItems.forEach(i => i.classList.remove('active'));

      // Toggle current item if it wasn't already active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
});