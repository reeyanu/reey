// sections fade in as you scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add('show');
  });
}, { threshold: 0.08 });

document.querySelectorAll('section').forEach((s) => io.observe(s));

// wallet copy buttons
document.querySelectorAll('.copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    if (!value) return;
    try { await navigator.clipboard.writeText(value); } catch {}
    btn.textContent = 'copied';
    setTimeout(() => { btn.textContent = 'copy'; }, 900);
  });
});
