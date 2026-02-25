/* ══════════════════════════════════════════════════
   DUAL STUDIOS — js/main.js
   Requires: js/projects.js loaded first
   ══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Render work grid from PROJECTS data ── */
  const grid = document.getElementById('workGrid');
  if (grid && typeof PROJECTS !== 'undefined') {
    PROJECTS.forEach(p => {
      const card = document.createElement('div');
      card.className = 'work-card' + (p.feat ? ' feat' : '');
      card.dataset.cat = p.cat;
      card.onclick = () => openCaseStudy(p.id);
      const styleAttr = p.style ? ` style="${p.style}"` : '';
      card.innerHTML = `
        <img class="work-card-img" src="${p.img}" alt="${p.name}"${styleAttr}>
        <div class="work-card-info">
          <div class="work-card-label">Featured Project</div>
          <div class="work-card-name">${p.name}</div>
          <div class="work-card-desc">${p.desc}</div>
          <div class="work-card-tags">${p.tags.map(t => '<span class="work-tag">'+t+'</span>').join('')}</div>
        </div>`;
      grid.appendChild(card);
    });
  }

  /* ── Nav scroll ── */
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── Mobile nav ── */
  const burger = document.querySelector('.burger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (burger) burger.addEventListener('click', () => mobileNav.classList.toggle('open'));
  document.querySelectorAll('.mobile-nav a').forEach(a => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  /* ── Word flip ── */
  const fL = document.querySelectorAll('#flipLeft span');
  const fR = document.querySelectorAll('#flipRight span');
  let fi = 0;
  if (fL.length) {
    setInterval(() => {
      fL.forEach(w => w.classList.remove('active'));
      fR.forEach(w => w.classList.remove('active'));
      fi = (fi + 1) % fL.length;
      fL[fi].classList.add('active');
      fR[fi].classList.add('active');
    }, 2200);
  }

  /* ── Scroll reveal ── */
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(r => obs.observe(r));

  /* ── Filter tabs ── */
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const f = tab.dataset.filter;
      document.querySelectorAll('.work-card').forEach(c => {
        c.style.display = (f === 'all' || (c.dataset.cat || '').includes(f)) ? '' : 'none';
      });
    });
  });

  /* ── FAQ accordion ── */
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      document.querySelectorAll('.faq-item').forEach(i => { if (i !== item) i.classList.remove('open'); });
      item.classList.toggle('open');
    });
  });

  /* ── Smooth scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); closeCaseStudy(); window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' }); }
    });
  });
});

/* ── Case Study open/close (global functions) ── */
function openCaseStudy(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById('csBg').style.backgroundImage = `url('${p.img}')`;
  document.getElementById('csTitle').textContent = p.name;
  document.getElementById('csDesc').textContent = p.desc;
  document.getElementById('csTags').innerHTML = p.tags.map(t => '<span class="work-tag">'+t+'</span>').join('');
  document.getElementById('csVideo').innerHTML = `<iframe src="https://player.vimeo.com/video/${p.vimeo}?title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  document.getElementById('csOverview').textContent = p.overview;
  document.getElementById('csDetails').innerHTML = `
    <div><div class="cs-detail-label">Services</div><div class="cs-detail-val">${p.services}</div></div>
    <div><div class="cs-detail-label">Location</div><div class="cs-detail-val">${p.location}</div></div>
    <div><div class="cs-detail-label">Director</div><div class="cs-detail-val">${p.director}</div></div>
    <div><div class="cs-detail-label">Client</div><div class="cs-detail-val">${p.name}</div></div>`;
  document.getElementById('csProcess').textContent = p.process;
  document.getElementById('caseStudy').classList.add('open');
  document.getElementById('caseStudy').scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function closeCaseStudy() {
  document.getElementById('caseStudy').classList.remove('open');
  document.body.style.overflow = '';
  document.getElementById('csVideo').innerHTML = '';
}
