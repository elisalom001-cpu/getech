const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

toggle?.setAttribute('aria-expanded', 'false');
nav?.setAttribute('aria-label', 'Main navigation');

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const servicePages = ['services.html', 'hvac.html', 'refrigeration.html', 'plumbing.html', 'electrical.html', 'maintenance.html'];
const activeClass = page => currentPage === page ? ' class="active-link"' : '';

if (nav) {
  nav.innerHTML = `
    <a${activeClass('index.html')} href="index.html">Home</a>
    <a${activeClass('about.html')} href="about.html">About GETECH</a>
    <div class="nav-services">
      <a${servicePages.includes(currentPage) ? ' class="active-link"' : ''} href="services.html">Services <span>⌄</span></a>
      <div class="service-menu">
        <a href="hvac.html">Heating & Air Conditioning</a>
        <a href="refrigeration.html">Commercial Refrigeration</a>
        <a href="plumbing.html">Plumbing & Water Heaters</a>
        <a href="electrical.html">Electrical Services</a>
        <a href="maintenance.html">Preventive Maintenance</a>
      </div>
    </div>
    <a href="index.html#process">Our Process</a>
    <a href="index.html#service-areas">Service Areas</a>
    <a${activeClass('faq.html')} href="faq.html">FAQ</a>
    <a class="nav-cta" href="contact.html">Schedule service <span>→</span></a>`;
}

const footer = document.querySelector('footer');
if (footer) {
  footer.innerHTML = `<div class="container footer-grid">
    <div class="footer-brand"><a class="brand brand-footer" href="index.html"><span class="brand-mark">G</span><span class="brand-name"><strong>GETECH</strong><small>Enterprise</small></span></a><p>Essential comfort and mechanical services for Indianapolis homes and businesses.</p></div>
    <div><strong>Services</strong><a href="hvac.html">Heating & cooling</a><a href="refrigeration.html">Refrigeration</a><a href="plumbing.html">Plumbing</a><a href="electrical.html">Electrical</a><a href="maintenance.html">Maintenance</a></div>
    <div><strong>Company</strong><a href="index.html">Home</a><a href="about.html">About GETECH</a><a href="index.html#process">Our Process</a><a href="index.html#service-areas">Service Areas</a><a href="faq.html">FAQ</a></div>
    <div><strong>Contact</strong><a href="tel:+19544953363">(954) 495-3363</a><a href="mailto:gedeonestim4@gmail.com">gedeonestim4@gmail.com</a><span>Indianapolis, IN 46235</span><a href="contact.html">Schedule service</a></div>
  </div><div class="container footer-bottom"><span>© <span id="year"></span> GETECH Enterprise</span><span>EPA-certified HVAC technician</span></div>`;
}

document.querySelectorAll('.brand').forEach(brand => {
  brand.innerHTML = '<img class="site-logo" src="assets/getech-logo-transparent-v2.png" alt="GETECH Enterprise">';
});

const homeServiceAreas = document.querySelector('.home-area');
if (homeServiceAreas) {
  homeServiceAreas.id = 'service-areas';
  const areaLink = homeServiceAreas.querySelector('.text-link');
  if (areaLink) {
    areaLink.href = 'contact.html';
    areaLink.textContent = 'Check service availability →';
  }
  if (window.location.hash === '#service-areas') {
    requestAnimationFrame(() => homeServiceAreas.scrollIntoView());
  }
}

const processLink = document.querySelector('.process-head > a');
if (processLink) {
  processLink.href = 'contact.html';
  processLink.textContent = 'Schedule service →';
}

toggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.focus();
  }
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const requestedService = new URLSearchParams(window.location.search).get('service');
const serviceSelect = document.getElementById('service');
if (requestedService && serviceSelect) {
  const matchingOption = [...serviceSelect.options].find(option => option.text === requestedService);
  if (matchingOption) serviceSelect.value = matchingOption.value;
}

document.getElementById('serviceForm')?.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const zip = document.getElementById('zip').value.trim();
  const property = document.getElementById('property').value;
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  const body = encodeURIComponent(
`GETECH service request

Name: ${name}
Phone: ${phone}
Email: ${email || 'Not provided'}
Service ZIP: ${zip}
Property type: ${property}
Service needed: ${service}

Issue:
${message}`
  );

  window.open(`https://wa.me/19544953363?text=${body}`, '_blank', 'noopener');
});
