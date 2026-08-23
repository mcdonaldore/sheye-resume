const progress = document.querySelector('.progress');
const topBtn = document.querySelector('#topBtn');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#navLinks');

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(window.scrollY / max) * 100}%`;
  topBtn.style.display = window.scrollY > 600 ? 'block' : 'none';
});

topBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.12});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelector('#year').textContent = new Date().getFullYear();
