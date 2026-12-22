const WHATSAPP_NUMBER = '';

const menu = document.getElementById('menu');
const menuToggle = document.querySelector('.menu-toggle');

function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
}

menuToggle.addEventListener('click', () => {
    setMenu(!menu.classList.contains('is-open'));
});

menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

// Formulario de reservas

const form = document.getElementById('booking-form');
const service = document.getElementById('servicio');
const date = document.getElementById('fecha');
const time = document.getElementById('hora');
const status = document.getElementById('booking-message');
const submit = form.querySelector('button[type="submit"]');

const now = new Date();

date.min = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
].join('-');

// Seleccionar servicio automáticamente

document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
        service.value = link.dataset.service;
    });
});

// Activar formulario

const live = /^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER);

submit.disabled = false;

submit.textContent = live
    ? 'Solicitar por WhatsApp'
    : 'Probar solicitud de reserva';

status.textContent = live
    ? 'Disponibilidad pendiente de confirmación.'
    : 'Modo demostración: no se enviarán mensajes reales.';

status.style.whiteSpace = 'pre-line';

form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = document.getElementById('nombre').value.trim();
    const barber = document.getElementById('barbero').value;

    if (!name) {
        status.textContent = 'Por favor, escribe tu nombre.';
        return;
    }

    const appointment = new Date(date.value + 'T' + time.value);

    if (!Number.isFinite(appointment.getTime()) || appointment <= new Date()) {
        status.textContent = 'Selecciona una fecha y hora futuras.';
        return;
    }

    const formattedDate = date.value.split('-').reverse().join('/');

    const message = [
        '¡Hola, Distrito Barber Studio!',
        'Quisiera solicitar una cita.',
        '',
        'Nombre: ' + name,
        'Servicio: ' + service.value,
        'Barbero: ' + barber,
        'Fecha: ' + formattedDate,
        'Hora: ' + time.value,
        '',
        '¿Podrían confirmarme la disponibilidad?'
    ].join('\n');

    if (!live) {
        status.textContent = 'Vista previa de la solicitud:\n\n' + message;
        return;
    }

    const url = 'https://wa.me/' + WHATSAPP_NUMBER
        + '?text=' + encodeURIComponent(message);

    window.location.href = url;
});