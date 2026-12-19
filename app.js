import { initialState, toggleAttendance, formatHours } from './demo-state.js';

const byId = (id) => document.getElementById(id);
const toggle = document.querySelector('.menu-toggle');
const nav = byId('navigation');
const links = nav.querySelectorAll('a');

function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
links.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});

let state = initialState();
let message = 'Ready for check-in';
function render() {
  byId('occupancy').textContent = state.occupancy;
  byId('daily-visits').textContent = state.checkIns;
  byId('member-visits').textContent = state.visits;
  byId('member-hours').textContent = formatHours(state.minutes);
  byId('member-points').textContent = state.points;
  byId('session-message').textContent = message;
  byId('session-detail').textContent = state.inside ? 'Inside gym · demo' : 'Outside gym';
  byId('attendance-action').firstChild.nodeValue = state.inside ? 'Check out member ' : 'Check in member ';
}

byId('attendance-action').addEventListener('click', () => {
  state = toggleAttendance(state);
  message = state.inside ? 'Member checked in' : 'Session completed · +10 points';
  render();
});
byId('reset-demo').addEventListener('click', () => {
  state = initialState();
  message = 'Demo reset · ready for check-in';
  render();
});

const copy = {
  staff: [
    'Staff experience', 'Your front desk in one place.',
    'Staff can look up a member, verify their status, and record check-in and check-out. Gym owners can review business records with the right permissions.',
    'Manual attendance + QR scanning', 'Core operations designed to work offline'
  ],
  member: [
    'Member experience', 'A membership pass in their pocket.',
    'With a configured online portal and verified sender, members receive a unique QR pass and private email link. Their read-only portal displays membership validity, completed visits, hours, and points.',
    'No management access or member app', 'Portal updates after an online sync'
  ]
};
const viewButtons = document.querySelectorAll('[data-view]');
function selectView(view) {
  if (!Object.hasOwn(copy, view)) return;
  viewButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
  byId('staff-panel').hidden = view !== 'staff';
  byId('member-panel').hidden = view !== 'member';
  ['preview-label', 'preview-heading', 'preview-description', 'preview-note-one', 'preview-note-two'].forEach((id, i) => {
    byId(id).textContent = copy[view][i];
  });
}
viewButtons.forEach((button) => button.addEventListener('click', () => selectView(button.dataset.view)));
byId('member-preview-link').addEventListener('click', () => selectView('member'));
render();
