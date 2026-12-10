'use strict';

// Existing configuration is intentionally preserved. Set the official number
// with country code and digits only before enabling WhatsApp (e.g. 212...).
const WHATSAPP_NUMBER = '';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const form = document.querySelector('#whatsapp-form');
const status = form.querySelector('.form-status');
const lightbox = document.querySelector('#lightbox');

let lastGalleryTrigger = null;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function closeMenu() {
  navigation.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Ouvrir le menu');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  navigation.hidden = !open;
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const wasOpen = !navigation.hidden;
    closeMenu();
    if (wasOpen) menuButton.focus();
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();

function hasWhatsAppNumber() {
  return /^\d{8,15}$/.test(WHATSAPP_NUMBER);
}
function openWhatsApp(message) {
  if (!hasWhatsAppNumber()) return false;
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message),
    '_blank', 'noopener,noreferrer');
  return true;
}
function selectActivity(activity) {
  form.elements.activity.value = activity;
}
function revealContact() {
  form.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'center' });
  form.elements.name.focus({ preventScroll: true });
}
document.querySelectorAll('.whatsapp-action').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const activity = link.dataset.activity;
    selectActivity(activity);
    const message = 'Bonjour Al Nawras !\nJe souhaite des informations sur : ' + activity + '.';
    if (openWhatsApp(message)) {
        } else {
      revealContact();
      status.textContent = 'Votre activité est sélectionnée. Le contact WhatsApp sera disponible dès que le numéro officiel sera renseigné.';
    }
  });
});

// Native validation handles required fields and the phone pattern;
// trimmed checks also reject names/messages made only of spaces.
['name', 'message'].forEach(name => {
  const field = form.elements[name];
  field.addEventListener('input', () => field.setCustomValidity(''));
});
form.addEventListener('submit', event => {
  event.preventDefault();
  ['name', 'message'].forEach(name => {
    const field = form.elements[name];
    const valid = name === 'name' ? field.value.trim().length >= 2 : field.value.trim().length > 0;
    field.setCustomValidity(valid ? '' : 'Merci de compléter ce champ.');
  });
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    'Bonjour Association Sportive Al Nawras !',
    '',
    'Nom et prénom : ' + data.get('name').trim(),
    'Téléphone : ' + data.get('phone').trim(),
    'Activité souhaitée : ' + data.get('activity'),
    '',
    'Message :',
    data.get('message').trim()
  ].join('\n');
  if (!openWhatsApp(message)) {
    status.textContent = 'Le numéro WhatsApp officiel n’est pas encore configuré. Aucun message n’a été envoyé.';
    return;
  }
  status.textContent = 'Votre message est prêt dans WhatsApp. Confirmez son envoi pour contacter l’association.';
});

// Client videos load only after a deliberate click; closing stops playback.
document.querySelectorAll('.gallery-open').forEach(button => {
  button.addEventListener('click', () => {
    const image = lightbox.querySelector('figure img');
    const figure = lightbox.querySelector('figure');
    const video = lightbox.querySelector('video');
    const caption = button.querySelector('img').alt;
    lastGalleryTrigger = button;
    if (button.dataset.video) {
      figure.hidden = true;
      video.hidden = false;
      video.poster = button.dataset.src;
      video.setAttribute('aria-label', caption);
      video.src = button.dataset.video;
    } else {
      video.hidden = true;
      figure.hidden = false;
      image.src = button.dataset.src;
      image.alt = caption;
      lightbox.querySelector('figcaption').textContent = caption + (button.dataset.authentic ? '' : ' — visuel d’illustration');
    }
    lightbox.showModal();
    if (button.dataset.video) video.play().catch(() => { /* Native controls remain available. */ });
  });
});
lightbox.addEventListener('close', () => {
  const video = lightbox.querySelector('video');
  video.pause();
  video.removeAttribute('src');
  video.load();
  lastGalleryTrigger?.focus({ preventScroll: true });
});
[lightbox].forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

