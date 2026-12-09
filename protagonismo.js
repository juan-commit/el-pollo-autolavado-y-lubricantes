
const hero = document.querySelector('.hero');
const frames = [...hero.querySelectorAll('.hero-media img')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let timer;
let visible = true;
let hovered = false;

function schedule() {
  clearTimeout(timer);
  if (reduced.matches || document.hidden || hovered || !visible || hero.contains(document.activeElement)) return;
  timer = setTimeout(() => {
    const current = frames[index];
    index = (index + 1) % frames.length;
    current.classList.replace('is-current','is-leaving');
    frames[index].classList.add('is-current');
    setTimeout(() => current.classList.remove('is-leaving'), 1200);
    schedule();
  }, 5500);
}

hero.addEventListener('pointerenter', event => {
  hovered = event.pointerType === 'mouse';
  schedule();
});
hero.addEventListener('pointerleave', () => {
  hovered = false;
  schedule();
});
hero.addEventListener('focusin', schedule);
hero.addEventListener('focusout', () => requestAnimationFrame(schedule));
document.addEventListener('visibilitychange', schedule);
reduced.addEventListener('change', schedule);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(hero);

const links = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const navigation = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const link = links.find(item => item.hash === '#' + entry.target.id);
    if (entry.isIntersecting) {
      for (const item of links) item.removeAttribute('aria-current');
      link.setAttribute('aria-current','location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}, {rootMargin:'-22% 0px -56% 0px'});
for (const link of links) navigation.observe(document.querySelector(link.hash));

const sectionReveal = new IntersectionObserver((entries, observer) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    observer.unobserve(target);
    if (reduced.matches || target.contains(document.activeElement)) continue;

    const title = target.matches('h2');
    target.animate([
      { opacity: title ? 0.15 : 0.4, transform: title ? 'translateY(26px) scale(.97)' : 'translateY(16px)' },
      { opacity: 1, transform: title ? 'translateY(0) scale(1)' : 'translateY(0)' },
    ], { id: 'section-reveal', duration: title ? 720 : 500, easing: 'cubic-bezier(.18,.75,.28,1)' });
  }
}, { rootMargin: '-120px 0px -9% 0px', threshold: 0.06 });

for (const section of document.querySelectorAll('[data-reveal-section]')) {
  const targets = section.querySelectorAll('h2, .section-intro p, .card, .location-card dl, .location-preview, #reserva .booking-card');
  for (const target of targets) sectionReveal.observe(target);
}
schedule();
