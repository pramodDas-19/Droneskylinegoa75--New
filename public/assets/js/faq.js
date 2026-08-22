// FAQ Accordion Script for DroneSkylineGoa75
document.addEventListener('DOMContentLoaded', () => {
  // Listen on the document for clicks on FAQ questions (Event Delegation)
  document.addEventListener('click', (event) => {
    const questionButton = event.target.closest('.faq-question');
    if (!questionButton) return;

    const item = questionButton.closest('.faq-item');
    if (!item) return;

    // Toggle active state for current item
    const isActive = item.classList.contains('active');
    
    // Close other FAQ items in the same list for a clean accordion effect
    const parentList = item.closest('.faq-list') || item.parentElement;
    if (parentList) {
      const activeItems = parentList.querySelectorAll('.faq-item.active');
      activeItems.forEach(activeItem => {
        if (activeItem !== item) {
          activeItem.classList.remove('active');
          const ans = activeItem.querySelector('.faq-answer');
          if (ans) {
            ans.style.maxHeight = null;
          }
        }
      });
    }

    // Toggle the clicked item
    if (isActive) {
      item.classList.remove('active');
      const answer = item.querySelector('.faq-answer');
      if (answer) {
        answer.style.maxHeight = null;
      }
    } else {
      item.classList.add('active');
      const answer = item.querySelector('.faq-answer');
      if (answer) {
        // Set max-height dynamically to scrollHeight for a perfectly smooth transition
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    }
  });

  // Re-adjust max-height on window resize if any FAQs are active (optional but robust)
  window.addEventListener('resize', () => {
    const activeAnswers = document.querySelectorAll('.faq-item.active .faq-answer');
    activeAnswers.forEach(answer => {
      answer.style.maxHeight = answer.scrollHeight + 'px';
    });
  });
});
