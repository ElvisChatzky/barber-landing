// menu toggle para mobile
const menuBtn = document.getElementById('menuBtn');
const nav = document.querySelector('.nav');
menuBtn && menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// pequeño helper: smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    e.preventDefault();
    const id = this.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if(target) target.scrollIntoView({behavior:'smooth'});
  });
});
