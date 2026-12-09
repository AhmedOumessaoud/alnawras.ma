'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); navigation.hidden = !open; });
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.querySelector('#year').textContent = new Date().getFullYear();
const dialog = document.querySelector('#lightbox');
const dialogImage = dialog.querySelector('img');
const dialogCopy = dialog.querySelector('.dialog-copy');
document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => { dialogCopy.replaceChildren(); dialogImage.hidden = false; dialogImage.src = `assets/${button.dataset.image}-hd.webp`; dialogImage.alt = button.querySelector('img').alt; dialog.showModal(); }));
const topics = {
 formation: ['Formation aux sports nautiques', 'De l’initiation au perfectionnement, découvrez une pratique encadrée en mer. Pour connaître les niveaux, les disponibilités, les conditions de participation et les tarifs, prenez contact avec l’association.', 'Bonjour, je souhaite en savoir plus sur la formation aux sports nautiques.'],
 projet: ['Notre futur centre de formation', 'Un projet dédié aux sports nautiques et à la progression des jeunes talents de la région. Le visuel présenté est une illustration du projet. Contactez l’association pour vous informer sur son avancement ou proposer une collaboration.', 'Bonjour, je souhaite en savoir plus sur le projet du centre de formation.']
};
document.querySelectorAll('.info-button').forEach(button => button.addEventListener('click', () => { const [title, description, message] = topics[button.dataset.topic]; dialogImage.hidden = true; dialogCopy.replaceChildren(); const heading = document.createElement('h2'); heading.textContent = title; const paragraph = document.createElement('p'); paragraph.textContent = description; const contact = document.createElement('button'); contact.className = 'button yellow'; contact.textContent = 'Contacter l’association'; contact.addEventListener('click', () => { dialog.close(); document.querySelector('[name="message"]').value = message; document.querySelector('#contact').scrollIntoView({behavior: 'smooth'}); document.querySelector('[name="name"]').focus({preventScroll:true}); }); dialogCopy.append(heading, paragraph, contact); dialog.showModal(); }));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
// Replace with the association's real WhatsApp number, including country code,
// digits only (for example: 212 followed by the subscriber number).
// Leave empty until configured: no visitor details will be sent to a placeholder.
const WHATSAPP_NUMBER = '';
document.querySelector('#whatsapp-form').addEventListener('submit', event => { event.preventDefault(); const form = event.currentTarget; if (!form.reportValidity()) return; const status = form.querySelector('.form-status'); if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) { status.textContent = 'Le numéro WhatsApp de l’association n’est pas encore configuré. Merci de revenir prochainement.'; return; } const data = new FormData(form); const message = `Bonjour Al Nawras !\nNom : ${data.get('name').trim()}\nTéléphone : ${data.get('phone').trim()}\n\n${data.get('message').trim()}`; window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer'); status.textContent = 'Votre message est prêt dans WhatsApp. Confirmez son envoi pour nous contacter.'; });
