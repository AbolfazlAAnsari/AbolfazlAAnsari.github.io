const links = Array.from(document.querySelectorAll('nav a[href^="#"]'));
const sections = links.map(link => document.querySelector(link.hash));
let scheduled = false;
let active = 0;
function showCurrentSection() {
  scheduled = false;
  const threshold = Math.max(110, Math.min(innerHeight * 0.28, 230));
  const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2;
  let current = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= threshold) current = index;
  });
  if (atEnd) current = sections.length - 1;
  if (current === active) return;
  links[active].removeAttribute('aria-current');
  links[current].setAttribute('aria-current', 'location');
  active = current;
}
function queueHighlight() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(showCurrentSection);
  }
}
addEventListener('scroll', queueHighlight, {passive:true});
addEventListener('resize', queueHighlight);
addEventListener('pageshow', queueHighlight);
document.fonts.ready.then(queueHighlight);

// Measure the first ten rows, including wrapped lines and their normal margins.
const feed = document.querySelector('#news .updates');
if (feed && feed.children.length > 10) {
  const rows = Array.from(feed.children).slice(0, 10);
  const fitNews = () => {
    const height = rows[9].getBoundingClientRect().bottom - rows[0].getBoundingClientRect().top;
    feed.style.setProperty('--ten-updates', Math.ceil(height) + 'px');
  };
  fitNews();
  const observer = new ResizeObserver(fitNews);
  rows.forEach(row => observer.observe(row));
}
