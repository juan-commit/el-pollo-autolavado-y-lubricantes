const filters = document.querySelectorAll('[data-filter]');
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const choice of filters) choice.setAttribute('aria-pressed', choice === filter);
    const category = filter.dataset.filter;
    const strip = filter.closest('section').querySelector('.service-window');
    strip.classList.toggle('is-filtered', category !== 'all');
    for (const card of strip.querySelectorAll('[data-category]')) {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    }
  });
}
