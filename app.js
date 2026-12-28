/* Qissa — long-form article demo. Every person and place is invented. */

const bar = document.getElementById('progressBar');
const body = document.getElementById('articleBody');

function updateProgress() {
  const rect = document.documentElement;
  const max = rect.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
}

// reading time from the article body, at 200 words a minute
function setReadingTime() {
  const words = (body.innerText || '').trim().split(/\s+/).filter(Boolean).length;
  document.getElementById('readTime').textContent = Math.max(1, Math.round(words / 200));
}

// footnotes: the marker highlights its note and scrolls to it
document.querySelectorAll('.fn').forEach(btn => {
  btn.addEventListener('click', () => {
    const note = document.getElementById('note-' + btn.dataset.note);
    if (!note) return;
    document.querySelectorAll('.fn').forEach(b => b.classList.remove('is-open'));
    document.querySelectorAll('.notes li').forEach(n => n.classList.remove('is-lit'));
    btn.classList.add('is-open');
    note.classList.add('is-lit');
    note.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

// font size control, kept between 0.9 and 1.25
let scale = 1;
function applyScale() {
  scale = Math.min(1.25, Math.max(0.9, Math.round(scale * 100) / 100));
  document.documentElement.style.setProperty('--scale', scale.toFixed(2));
}
document.getElementById('bigger').addEventListener('click', () => { scale += 0.08; applyScale(); });
document.getElementById('smaller').addEventListener('click', () => { scale -= 0.08; applyScale(); });

// section highlighting in the rail
const links = [...document.querySelectorAll('.rail__link')];
const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => l.classList.toggle('is-on', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-30% 0px -55% 0px' });
sections.forEach(s => io.observe(s));

// share buttons: copy the address, or open the print dialog
document.querySelectorAll('[data-share]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const kind = btn.dataset.share;
    const old = btn.textContent;
    if (kind === 'print') { window.print(); return; }
    try {
      await navigator.clipboard.writeText(location.href);
      btn.textContent = 'Copied';
    } catch (err) {
      btn.textContent = 'Copy failed';
    }
    setTimeout(() => { btn.textContent = old; }, 1400);
  });
});

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
setReadingTime();
updateProgress();
