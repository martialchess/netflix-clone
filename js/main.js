// --- TRENDING CAROUSEL LOGIC ---
// (No need for DOMContentLoaded wrapper if script is at bottom)

const trendingContainer = document.querySelector('.trending-inner-container');
const carousel = trendingContainer.querySelector('.trending-carousel');
const nextBtn = trendingContainer.querySelector('.next-btn');
const prevBtn = trendingContainer.querySelector('.prev-btn');
const items = carousel.querySelectorAll('.trending-item');

// Calculate scroll amount dynamically (5 cards per click)
const getScrollAmount = () => {
  const itemStyle = getComputedStyle(items[0]);
  const gap = parseFloat(itemStyle.marginRight) || 32; // default 2rem
  const itemWidth = items[0].offsetWidth + gap;
  return itemWidth * 5; // Scroll 5 items at a time
};

// Scroll next
nextBtn.addEventListener('click', () => {
  console.log('Scrolling right...');
  carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
});

// Scroll previous
prevBtn.addEventListener('click', () => {
  carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
});

// Toggle visibility of scroll buttons
carousel.addEventListener('scroll', () => {
  const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;

  // Show prev only when not at start
  prevBtn.style.display = carousel.scrollLeft > 0 ? 'flex' : 'none';

  // Hide next when at end
  nextBtn.style.display =
    carousel.scrollLeft >= maxScrollLeft - 10 ? 'none' : 'flex';
});





// FAQ Accordion
document.addEventListener('DOMContentLoaded', () => {
    const faqContainer = document.querySelector('.faq-content');

    faqContainer.addEventListener('click', (e) => {
        const groupHeader = e.target.closest('.faq-group-header');

        if (!groupHeader) return;

        const group = groupHeader.parentElement;
        const groupBody = group.querySelector('.faq-group-body');
        const icon = groupHeader.querySelector('i');

        // Toggle icon
        icon.classList.toggle('fa-plus');
        icon.classList.toggle('fa-minus');

        // Toggle visibility of body
        groupBody.classList.toggle('open');

        // Close other open FAQ bodies
        const otherGroups = faqContainer.querySelectorAll('.faq-group');

        otherGroups.forEach((otherGroup) => {
            if (otherGroup !== group) {
                const otherGroupBody = otherGroup.querySelector('.faq-group-body');
                const otherIcon = otherGroup.querySelector('.faq-group-header i');

                otherGroupBody.classList.remove('open');
                otherIcon.classList.remove('fa-minus');
                otherIcon.classList.add('fa-plus');
            }
        });
    });
});