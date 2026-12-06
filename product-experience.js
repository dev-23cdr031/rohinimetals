document.addEventListener('DOMContentLoaded', () => {
  const selector = document.querySelector('#product-category');
  if (!selector) return;
  const ranges = {
    pyro: { name: 'Pyrotechnic', title: 'Precision.<br><em>In every effect.</em>', copy: 'Explore three specialised aluminium powder grades. Compare the details that matter to your application.', count: '03', number: '01', next: 'industrial', file: 'products-pyrotechnic.html' },
    industrial: { name: 'Industrial', title: 'Fine particles.<br><em>Broad possibilities.</em>', copy: 'Five air atomized grades, from fine powders to coarse fractions. Find the specification for your process.', count: '05', number: '02', next: 'aac', file: 'products-industrial.html' },
    aac: { name: 'AAC blocks', title: 'Small particles.<br><em>Built for more.</em>', copy: 'Explore RMC-60 aluminium powder for AAC blocks. Every published specification, clearly presented.', count: '01', number: '03', next: 'pyro', file: 'products-aac.html' }
  };
  const pageRanges = {
    'products-pyrotechnic.html': 'pyro',
    'products-industrial.html': 'industrial',
    'products-aac.html': 'aac'
  };
  const pageName = window.location.pathname.split('/').pop();
  const isRangePage = Boolean(pageRanges[pageName]);
  if (isRangePage) selector.value = pageRanges[pageName];
  const hero = document.querySelector('.shop-hero');
  const main = document.querySelector('main');
  const applications = document.querySelector('.applications-section');
  const productGuide = document.querySelector('.product-guide');
  if (applications && productGuide) {
    applications.append(productGuide);
    productGuide.classList.add('product-guide-inline');
  }
  const progress = document.createElement('div');
  progress.className = 'product-scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  const closing = document.createElement('section');
  closing.className = 'product-next';

  function updateRange() {
    const key = selector.value;
    const range = ranges[key];
    if (!closing.isConnected) main.append(closing);
    document.title = `${range.name} Aluminium Powder | Rohini Metals`;
    document.body.dataset.range = key;
    hero.querySelector('.shop-hero-copy').innerHTML = `<p class="shop-kicker">ROHINI METALS <span>/</span> ${range.number} — ${range.name.toUpperCase()}</p><h1>${range.title}</h1><p class="shop-intro">${range.copy}</p><a class="shop-hero-link" href="#product-selector">Explore specifications <span aria-hidden="true">↓</span></a>`;
    hero.querySelector('.catalog-hero-index').innerHTML = `<div class="material-orbit" aria-hidden="true"><i></i><i></i><i></i><b>Al<span>13 / ALUMINIUM</span></b></div><div class="range-caption"><span>THE ${range.name.toUpperCase()} RANGE</span><strong>${range.count}<small> AVAILABLE ${range.count === '01' ? 'GRADE' : 'GRADES'}</small></strong></div>`;
    closing.innerHTML = `<div class="wrap"><p class="shop-kicker">CONTINUE EXPLORING / ${ranges[range.next].number}</p><a class="product-next-range" href="${ranges[range.next].file}">${ranges[range.next].name}<span aria-hidden="true">↗</span></a><div class="product-next-bottom"><p>Need help choosing a grade?</p><a href="contact.html#enquiry-form">Talk to our team <span aria-hidden="true">↗</span></a></div></div>`;
    const current = document.querySelector(`#${key}`);
    current.querySelector('.shop-section-heading h2').innerHTML = 'The details.<br><em>Side by side.</em>';
    document.querySelector('.catalog-selector h2').textContent = range.name + ' powders';
    document.querySelector('.catalog-selector p').textContent = 'Choose a range. Compare. Download.';
  }
  if (isRangePage) {
    updateRange();
    window.addEventListener('hashchange', updateRange);
  }

  // Preserve links to individual grades by focusing their comparison column.
  function revealGrade() {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (!hash.startsWith('grade-')) return;
    document.querySelectorAll('.catalog-table thead th').forEach(th => {
      const slug = th.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (`grade-${slug}` !== hash) return;
      document.querySelectorAll('.shop-section').forEach(section => { section.hidden = section !== th.closest('.shop-section'); });
      selector.value = th.closest('.shop-section').id;
      updateRange();
      th.id = hash;
      th.tabIndex = -1;
      th.focus({ preventScroll: true });
      th.scrollIntoView({ block: 'center', inline: 'center', behavior: 'auto' });
    });
  }
  revealGrade();
  window.addEventListener('hashchange', revealGrade);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = document.querySelectorAll('.shop-section-heading, .catalog-table-scroll, .product-next');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
  }), { threshold: .08 });
  targets.forEach((target, index) => { target.classList.add('product-reveal'); target.style.setProperty('--reveal-delay', `${index % 2 * 90}ms`); observer.observe(target); });
  let pending = false;
  function paintScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    hero.style.setProperty('--orbit-shift', reduced.matches ? '0px' : `${Math.min(window.scrollY * .1, 60)}px`);
    pending = false;
  }
  window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(paintScroll); } }, { passive: true });
  paintScroll();
});
