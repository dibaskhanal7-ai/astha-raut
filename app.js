const select = (selector) => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const settings = {
  email: '',
  // Enter the issuer's exact public verification URLs when available.
  credentialUrls: {}
};
const projects = [
  { id:'001', category:'stack', title:'Journey planner', symbol:'?', stack:['JavaScript','HTML','CSS'], detail:'A travel planning prototype that turns a trip length into a simple daily outline. It demonstrates the interface for a future full-stack itinerary tool.', demo:'<label>Trip duration <input type="number" min="1" max="14" value="3" data-field></label>' },
  { id:'002', category:'design', title:'Trip discovery', symbol:'?', stack:['UI/UX','Interaction design','CSS'], detail:'An interface concept for sorting trip ideas by traveler preference. The demo highlights how simple categories can make browsing easier.', demo:'<label>Travel style <select data-field><option>Culture</option><option>Nature</option><option>Adventure</option></select></label>' },
  { id:'003', category:'content', title:'Travel newsletter', symbol:'?', stack:['Email marketing','Content writing','HTML'], detail:'A writing and email concept that adapts a newsletter subject line to the reader's interests.', demo:'<label>Newsletter topic <select data-field><option>Local food</option><option>Weekend escapes</option><option>Hiking</option></select></label>' },
  { id:'004', category:'content', title:'Editorial planner', symbol:'�', stack:['Blog marketing','Content planning','JavaScript'], detail:'A planning prototype for preparing a short sequence of blog posts around one topic.', demo:'<label>Editorial theme <input value="Responsible travel" maxlength="70" data-field></label>' }
];
const credentials = [
  { title:'AI Fluency Framework & Foundations', id:'fwhw9ud5b7iw' },
  { title:'Claude 101', id:'gfsb25fxzp4c' }
];
const labels = {stack:'Full Stack Concept', design:'UI/UX Design', content:'Content & Marketing'};
const drawer = select('#drawer');
const ability = select('#ability');
const portfolioSource = new URL('./app.js', location.href);
const [repo] = location.pathname.split('/').filter(Boolean);
const owner = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : '';
const source = owner ? 'https://github.com/' + owner + '/' + (repo || owner + '.github.io') + '/blob/main/app.js' : portfolioSource.href;
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
function openDrawer(markup) {
  select('#drawer-content').innerHTML = markup;
  if (!drawer.open) drawer.showModal();
}
function renderProjects(category) {
  select('#projects').innerHTML = projects.filter((project) => category === 'all' || project.category === category).map((project) =>
    '<button class="project" data-project="' + project.id + '"><span class="meta number">' + project.id + '</span><span class="symbol" aria-hidden="true">' + project.symbol + '</span><strong>' + project.title + '</strong><span class="meta">' + labels[project.category] + '</span></button>'
  ).join('');
}
function alignFilter() {
  const active = select('.filter [aria-pressed="true"]');
  const indicator = select('#filter-indicator');
  indicator.style.width = active.offsetWidth + 'px';
  indicator.style.height = active.offsetHeight + 'px';
  indicator.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
}
select('.filter').addEventListener('click', ({ target }) => {
  const button = target.closest('[data-filter]');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  select('.filter [aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  alignFilter();
  renderProjects(button.dataset.filter);
});
new ResizeObserver(alignFilter).observe(select('.filter'));
document.fonts.ready.then(alignFilter);
renderProjects('all');
alignFilter();
const tripIdeas = {Culture:'Old town walks and local museums',Nature:'Botanical gardens and scenic lookouts',Adventure:'Day hikes and guided rafting'};
function showProject(project) {
  openDrawer('<p class="meta">Concept project � ' + project.id + '</p><h2 id="drawer-title">' + project.title + '</h2><p>' + project.detail + '</p><ul class="chips">' + project.stack.map((skill) => '<li>' + skill + '</li>').join('') + '</ul><div class="actions"><button class="pill primary" id="demo-toggle" aria-controls="demo" aria-expanded="false">Live demo</button><a class="pill secondary" href="' + escape(source) + '" target="_blank" rel="noopener">' + (owner ? 'GitHub source' : 'Demo source') + ' ?</a></div><div class="demo" id="demo" hidden>' + project.demo + '<output aria-live="polite"></output></div>');
  const toggle = select('#demo-toggle');
  const demo = select('#demo');
  const field = demo.querySelector('[data-field]');
  const output = demo.querySelector('output');
  function updateDemo() {
    const value = field.value.trim();
    const days = Math.max(1, Math.min(14, Number(value) || 1));
    const results = {
      '001': () => Array.from({length:days}, (_, i) => 'Day ' + (i + 1) + ' - ' + ['Explore locally','Plan an outdoor visit','Make time for local food'][i % 3]).join(' � '),
      '002': () => tripIdeas[value],
      '003': () => 'This weekend's travel inspiration: ' + value,
      '004': () => value ? ['Getting started with ', 'Three practical tips for ', 'Common questions about '].map((prefix) => prefix + value).join(' � ') : 'Enter a theme to generate ideas.'
    };
    output.textContent = results[project.id]();
  }
  field.addEventListener('input', updateDemo);
  toggle.addEventListener('click', () => {
    demo.hidden = !demo.hidden;
    toggle.setAttribute('aria-expanded', String(!demo.hidden));
    if (!demo.hidden) { updateDemo(); field.focus(); }
  });
}
select('#projects').addEventListener('click', ({target}) => {
  const button = target.closest('[data-project]');
  if (button) showProject(projects.find((project) => project.id === button.dataset.project));
});
const roles = ['Fullstack Developer','UI/UX Designer','Content Writer','Blog & Email Marketing'];
let roleIndex = 0;
setInterval(async () => {
  if (reduced.matches || document.hidden) return;
  const role = select('#role');
  const timing = {duration:240,easing:'cubic-bezier(.16,1,.3,1)'};
  await role.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-10px)'}], timing).finished;
  roleIndex = (roleIndex + 1) % roles.length;
  role.textContent = roles[roleIndex];
  role.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}], timing);
}, 3000);
select('#ability-open').addEventListener('click', () => ability.showModal());
select('#hire').addEventListener('click', () => ability.close());
const card = select('#ability-card');
let tiltFrame;
function resetTilt() {
  cancelAnimationFrame(tiltFrame);
  card.style.removeProperty('--rx');
  card.style.removeProperty('--ry');
}
card.addEventListener('pointermove', (event) => {
  if (reduced.matches || event.pointerType !== 'mouse') return;
  const rect = ability.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  cancelAnimationFrame(tiltFrame);
  tiltFrame = requestAnimationFrame(() => {
    card.style.setProperty('--rx', -y * 14 + 'deg');
    card.style.setProperty('--ry', x * 14 + 'deg');
  });
});
card.addEventListener('pointerleave', resetTilt);
ability.addEventListener('close', resetTilt);
for (const dialog of [drawer, ability]) dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({target}) => {
      target.classList.remove('waiting');
      observer.unobserve(target);
    });
  }, {rootMargin:'0px 0px -36px 0px'});
  document.querySelectorAll('.reveal').forEach((section) => {
    section.classList.add('waiting');
    observer.observe(section);
  });
}
async function copy(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(value); return true; } catch { /* Try selection fallback. */ }
  }
  const area = document.createElement('textarea');
  area.value = value;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  const focused = document.activeElement;
  (document.querySelector('dialog[open]') || document.body).append(area);
  area.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { /* Keep visible text available for manual copying. */ }
  area.remove();
  focused?.focus();
  return copied;
}
select('#credentials').innerHTML = credentials.map(({title,id}) =>
  '<article class="record"><h3>' + escape(title) + '</h3><span>Anthropic � Apr 2026</span><div class="actions"><button class="pill" data-copy="' + id + '" aria-label="Copy credential ID ' + id + '"><code class="meta">' + id + '</code> Copy</button><button class="pill secondary" data-credential="' + id + '">Show credential ?</button><span role="status" class="badge" hidden></span></div></article>'
).join('');
select('#credentials').addEventListener('click', async ({target}) => {
  const button = target.closest('button');
  if (!button) return;
  if (button.dataset.copy) {
    const badge = button.parentElement.querySelector('.badge');
    const copied = await copy(button.dataset.copy);
    badge.textContent = copied ? 'Copied!' : 'Select the ID to copy it.';
    badge.hidden = false;
    clearTimeout(badge.hideTimer);
    badge.hideTimer = setTimeout(() => { badge.hidden = true; }, 1900);
  } else {
    const credential = credentials.find(({id}) => id === button.dataset.credential);
    const url = settings.credentialUrls[credential.id];
    openDrawer('<p class="meta">Anthropic � Apr 2026</p><h2 id="drawer-title">' + escape(credential.title) + '</h2><p>Credential ID <code>' + credential.id + '</code></p>' + (url ? '<div class="actions"><a class="pill primary" href="' + escape(url) + '" target="_blank" rel="noopener">Verify with issuer ?</a></div>' : '<p>The public issuer verification link has yet to be added.</p>'));
  }
});
const form = select('#contact-form');
form.noValidate = true;
const contactStatus = select('#contact-status');
const draft = select('#email-draft');
if (settings.email) select('#contact-note').textContent = 'Prepare a message and open it in your email app.';
function validate(field) {
  const value = field.value.trim();
  let message = '';
  if (!value) message = 'Enter your ' + field.name + '.';
  else if (field.validity.typeMismatch) message = 'Enter a valid email address.';
  else if (value.length < field.minLength) message = 'Use at least ' + field.minLength + ' characters.';
  select('#' + field.name + '-error').textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}
const fields = [...form.querySelectorAll('input,textarea')];
fields.forEach((field) => {
  field.addEventListener('blur', () => validate(field));
  field.addEventListener('input', () => {
    validate(field);
    contactStatus.textContent = '';
    draft.hidden = true;
  });
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) { invalid[0].focus(); return; }
  const [name,email,message] = fields.map((field) => field.value.trim());
  const body = message + '\n\n' + name + '\n' + email;
  draft.href = 'mailto:' + settings.email + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + name) + '&body=' + encodeURIComponent(body);
  draft.hidden = false;
  contactStatus.textContent = 'Message prepared. Open your email app to review and send it.';
  contactStatus.classList.remove('confirmed');
  requestAnimationFrame(() => contactStatus.classList.add('confirmed'));
});


