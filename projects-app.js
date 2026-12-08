const select = (selector) => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const settings = {
  email: '',
  // Enter the issuer’s exact public verification URLs when available.
  credentialUrls: {}
};
// Add project entries to each door when the work is ready to publish.
const projects = [
  {"id":"001","category":"web","label":"Web Developer","area":"Web Development","preview":["Responsive pages","Frontend and backend","Launch and performance"],"ideas":[["Responsive portfolio","Show the live site, mobile layouts, and the accessibility or performance improvements you made."],["Full-stack web tool","Show a user flow, the interface, the API or database, and a demo."]],"work":[]},
  {"id":"002","category":"app","label":"App Developer","area":"App Development","preview":["App flows","Interactive screens","Testing and iteration"],"ideas":[["Mobile app prototype","Show the problem, the main screens, and a short walkthrough of the core flow."],["Working app","Include the platform, your contribution, testing notes, and a demo or download link."]],"work":[]},
  {"id":"003","category":"design","label":"UI/UX Designer","area":"UI/UX Design","preview":["User research","Wireframes and flows","Prototypes and testing"],"ideas":[["UX redesign","Show the research, before-and-after screens, and how feedback changed the design."],["Interactive prototype","Include the user journey, key decisions, and a link to the prototype."]],"work":[]},
  {"id":"004","category":"content","label":"Content Strategist","area":"Content Strategy","preview":["Audience research","Editorial planning","Content & Marketing"],"ideas":[["Editorial strategy","Show the audience, content pillars, sample briefs, and an editorial calendar."],["Content & Marketing campaign","Include the campaign goal, channel choices, sample content, and results if available."]],"work":[]}
];
const credentials = [
  { title:'AI Fluency Framework & Foundations', id:'fwhw9ud5b7iw' },
  { title:'Claude 101', id:'gfsb25fxzp4c' }
];
const drawer = select('#drawer');
const ability = select('#ability');
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
function openDrawer(markup) {
  select('#drawer-content').innerHTML = markup;
  if (!drawer.open) drawer.showModal();
}
const gallery = select('#projects');
const preview = select('#door-preview');
let previewed = null;
let tapped = null;
let opening = null;
let openingTimer;
function renderProjects(category) {
  clearTimeout(openingTimer);
  opening = null;
  tapped = null;
  const visible = projects.filter((project) => category === 'all' || project.category === category);
  gallery.innerHTML = visible.map((project) => {

    return `<button class="project project-door" data-project="${project.id}" aria-haspopup="dialog" aria-label="Door ${project.id}: ${escape(project.label)}">
      <span class="door-room" aria-hidden="true"></span>
      <span class="door-leaf" aria-hidden="true"><span class="door-number meta">${project.id}</span><span class="door-plaque">${escape(project.label)}</span><span class="door-handle"></span></span>
    </button>`;
  }).join('');
  showPreview(visible[0].id);
}
function showPreview(id) {
  if (previewed === id) return;
  previewed = id;
  const notes = projects.find((project) => project.id === id);
  preview.innerHTML = `<div class="door-preview-copy"><h3>${escape(notes.area)}</h3></div><ul>${notes.preview.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`;
}
function alignFilter() {
  const active = select('.filter [aria-pressed="true"]');
  const indicator = select('#filter-indicator');
  indicator.style.width = active.offsetWidth + 'px';
  indicator.style.height = active.offsetHeight + 'px';
  indicator.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
}
const filterGroup = select('.filter');
for (const button of filterGroup.querySelectorAll('button[data-filter]:not([data-filter="all"])')) button.remove();
for (const project of projects) {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.filter = project.category;
  button.setAttribute('aria-pressed', 'false');
  button.textContent = project.label;
  filterGroup.append(button);
}
filterGroup.addEventListener('click', ({ target }) => {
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
function showProject(project) {
  const entries = project.work.map(({title, detail}) =>
    '<section><h3>' + escape(title) + '</h3><p>' + escape(detail) + '</p></section>'
  ).join('');
  openDrawer('<p class="meta">Door ' + project.id + '</p><h2 id="drawer-title">' + escape(project.area) + '</h2>' +
    (entries ? '<div class="case-sections">' + entries + '</div>' : '<h3 class="suggestion-title">What to include</h3><div class="case-sections">' + project.ideas.map(([title, detail]) => '<section><h3>' + escape(title) + '</h3><p>' + escape(detail) + '</p></section>').join('') + '</div>'));
}
gallery.addEventListener('pointerover', (event) => {
  const door = event.target.closest('.project-door');
  if (door && event.pointerType === 'mouse' && !opening) showPreview(door.dataset.project);
});
gallery.addEventListener('focusin', (event) => {
  const door = event.target.closest('.project-door');
  if (door && !opening) showPreview(door.dataset.project);
});
let touchActivation = false;
gallery.addEventListener('pointerdown', (event) => {
  touchActivation = event.pointerType === 'touch' || event.pointerType === 'pen';
});
gallery.addEventListener('click', (event) => {
  const door = event.target.closest('.project-door');
  if (!door || opening) return;
  const id = door.dataset.project;
  const needsSecondTap = event.detail !== 0 && touchActivation && tapped !== id;
  showPreview(id);
  gallery.querySelector('.is-peeking')?.classList.remove('is-peeking');
  if (needsSecondTap) {
    tapped = id;
    door.classList.add('is-peeking');
    return;
  }
  tapped = null;
  opening = door;
  door.classList.add('is-opening');
  function enter() {
    if (opening !== door) return;
    showProject(projects.find((project) => project.id === id));
    drawer.addEventListener('close', () => {
      opening = null;
      door.classList.remove('is-opening');
    }, {once:true});
  }
  if (reduced.matches) enter();
  else openingTimer = setTimeout(enter, 470);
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
  '<article class="record"><h3>' + escape(title) + '</h3><span>Anthropic · Apr 2026</span><div class="actions"><button class="pill" data-copy="' + id + '" aria-label="Copy credential ID ' + id + '"><code class="meta">' + id + '</code> Copy</button><button class="pill secondary" data-credential="' + id + '">Show credential ↗</button><span role="status" class="badge" hidden></span></div></article>'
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
    openDrawer('<p class="meta">Anthropic · Apr 2026</p><h2 id="drawer-title">' + escape(credential.title) + '</h2><p>Credential ID <code>' + credential.id + '</code></p>' + (url ? '<div class="actions"><a class="pill primary" href="' + escape(url) + '" target="_blank" rel="noopener">Verify with issuer ↗</a></div>' : '<p>The public issuer verification link has yet to be added.</p>'));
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
