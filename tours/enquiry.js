'use strict';

const form = document.querySelector('#tour-enquiry');
const tour = document.querySelector('#tour-package');
const airport = document.querySelector('#airport');
const message = document.querySelector('#message');
const start = form.elements.namedItem('start');
const end = form.elements.namedItem('end');
const airportForTour = {
  mumbai: 'Mumbai (BOM)',
  kolkata: 'Kolkata (CCU)',
  delhi: 'Delhi (DEL)',
  discovery: 'Mumbai (BOM)',
};

function selectDefaultAirport() {
  const suggested = airportForTour[tour.value];
  if (suggested) airport.value = suggested;
}

function invalidateDraft() {
  message.hidden = true;
}

tour.addEventListener('change', selectDefaultAirport);
for (const link of document.querySelectorAll('[data-package]')) {
  link.addEventListener('click', () => {
    tour.value = link.dataset.package;
    selectDefaultAirport();
    invalidateDraft();
  });
}

function syncDates() {
  end.min = start.value || start.min;
  end.setCustomValidity(end.value && start.value && end.value < start.value
    ? 'Choose a return date on or after the departure date.'
    : '');
}

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
start.min = `${year}-${month}-${day}`;
syncDates();
form.addEventListener('input', () => {
  syncDates();
  invalidateDraft();
});
form.addEventListener('change', invalidateDraft);

form.addEventListener('submit', event => {
  event.preventDefault();
  syncDates();
  if (!form.reportValidity()) return;

  const details = new FormData(form);
  const get = key => String(details.get(key) || '').trim();
  const packageName = tour.selectedOptions[0].textContent;
  const budget = get('budget');
  const body = [
    'Hello Go Abroad Travels,\n',
    'Please send me a written quote for this trip.',
    `Tour: ${packageName}`,
    `Departure airport: ${get('airport')}`,
    `Name: ${get('name')}`,
    `Email: ${get('email')}`,
    get('phone') && `Phone / WhatsApp: ${get('phone')}`,
    `Earliest departure: ${get('start') || 'Flexible'}`,
    `Latest return: ${get('end') || 'Flexible'}`,
    `Travellers: ${get('adults')} adults, ${get('children')} children`,
    `Flights: ${get('flights')}`,
    `Hotel preference: ${get('hotel')}`,
    budget && `Total group budget: INR ${Number(budget).toLocaleString('en-IN')}`,
    get('notes') && `Additional requests: ${get('notes')}`,
  ].filter(Boolean).join('\n');

  document.querySelector('#preview').textContent = body;
  const subject = encodeURIComponent(`Tour enquiry — ${packageName}`);
  const messageText = encodeURIComponent(body);
  document.querySelector('#email-link').href = `mailto:info@goabroadtravels.de?subject=${subject}&body=${messageText}`;
  document.querySelector('#wa-link').href = `https://wa.me/4915560310307?text=${messageText}`;
  message.hidden = false;
  document.querySelector('#message-title').focus();
});

form.hidden = false;
