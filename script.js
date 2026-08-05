document.getElementById('year').textContent = new Date().getFullYear();

function handleSubmit(e) {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Message sent — thanks, I\'ll get back to you soon.';
  e.target.reset();
  setTimeout(() => { status.textContent = ''; }, 4000);
}

// subtle reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.layer, .project-row').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
