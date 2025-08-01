// Typing effect for hero name
const fullName = "Aswini L";
let idx = 0;
function typeWriter() {
  if (idx <= fullName.length) {
    document.getElementById("typed-name").textContent = fullName.slice(0, idx++);
    setTimeout(typeWriter, 120);
  }
}
document.addEventListener('DOMContentLoaded', typeWriter);

// Stats counter
function animateStats() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    function updateCount() {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = Math.max(1, Math.ceil(target / 60));
      if (count < target) {
        counter.innerText = count + increment;
        setTimeout(updateCount, 18);
      } else {
        counter.innerText = target;
      }
    }
    updateCount();
  });
}
const statsSection = document.getElementById('stats');
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) animateStats(); });
}, { threshold: 0.6 });
if (statsSection) statObserver.observe(statsSection);

// Project filtering
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'flex' : 'none';
    });
  };
});
if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll(".card"), { max:9, speed:400, glare:true, "max-glare":0.19 });
}
const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });},{ threshold: 0.14 });
document.querySelectorAll('.section-animated, .slide-up').forEach(el => observer.observe(el));
window.onscroll = function() {
  let scrollBar = document.getElementById("scroll-bar");
  let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let scrolled = (winScroll / height) * 100;
  scrollBar.style.width = scrolled + "%";
};
// Nav highlighting / smooth scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (window.pageYOffset >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});
const body = document.body;
const toggleTheme = document.getElementById('toggleTheme');
if (localStorage.getItem('theme') === 'light') body.classList.add('light-mode');
toggleTheme.onclick = () => {
  body.classList.toggle('light-mode');
  localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
};
const projectInfos = [
  { title: "Gender & Age Detection UI", img: "gender-age.jpg", desc: "ML model for user gender and age inference." },
  { title: "Crop Leaf Disease Detection", img: "crop-leaf.jpg", desc: "AI image recognition of crop leaf diseases." },
  { title: "Disease-Gene Association", img: "gene-disease.jpg", desc: "AI for gene-disease relationships." },
  { title: "Smart USB Cable", img: "smart-usb.jpg", desc: "Voltage-regulated cable for reliable charging." }
];
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.querySelector('.modal-close');
document.querySelectorAll('.project-list .card').forEach((card, i) => {
  card.addEventListener('click', () => {
    const p = projectInfos[i];
    modalBody.innerHTML = `<img src="${p.img}" alt="${p.title}" style="width:100%;border-radius:10px;margin-bottom:17px;">
      <h3 id="modal-title" style="color:#b57fed;font-size:1.2rem;margin-bottom:8px;">${p.title}</h3>
      <p style="color:#443983;font-size:.97rem;">${p.desc}</p>`;
    modal.style.display = 'flex'; modal.setAttribute('aria-hidden', 'false');
    setTimeout(()=>{modalBody.focus()},140);
  });
});
modalClose.onclick = () => { modal.style.display = 'none'; modal.setAttribute('aria-hidden', 'true'); };
window.onclick = function(event) {
  if (event.target === modal) { modal.style.display = 'none'; modal.setAttribute('aria-hidden', 'true'); }
};
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.style.display = window.scrollY > 320 ? 'block' : 'none';
});
backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
// Contact Form: Formspree AJAX
const form = document.getElementById('contactForm');
const thankYouMessage = document.getElementById('thankYouMessage');
if (form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    const formData = new FormData(form);
    fetch(form.action, {
      method: form.method,
      headers: { 'Accept': 'application/json' },
      body: formData
    }).then(response => {
      if (response.ok) {
        form.reset();
        form.style.display = 'none';
        thankYouMessage.style.display = 'block';
      } else {
        response.json().then(data => {
          if (data.errors) alert(data.errors.map(error => error.message).join(", "));
          else alert('Oops! There was a problem submitting your form');
        });
      }
    }).catch(() => { alert('Oops! There was a problem submitting your form'); });
  });
}
