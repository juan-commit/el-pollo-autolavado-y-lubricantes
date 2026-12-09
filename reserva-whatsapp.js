
const booking = document.querySelector('#reservation');
const select = booking.elements.package;
const selected = new URLSearchParams(location.search).get('paquete');
if ([...select.options].some(option => option.value === selected)) select.value = selected;
const today = new Intl.DateTimeFormat('sv-SE', {timeZone:'America/Managua',dateStyle:'short'}).format(new Date());
booking.elements.date.min = today;
booking.addEventListener('submit', event => {
  event.preventDefault();
  const {date,time} = booking.elements;
  const status = document.querySelector('#reservation-status');
  if (new Date(date.value+'T12:00:00Z').getUTCDay()===0 ||
      new Date(date.value+'T'+time.value+':00-06:00') <= new Date()) {
    status.textContent = 'Elegí un turno futuro de lunes a sábado.';
    return;
  }
  const day = new Date(date.value+'T12:00:00-06:00').toLocaleDateString('es-NI',{timeZone:'America/Managua',dateStyle:'full'});
  const service = select.selectedOptions[0].textContent.trim();
  const url = new URL(modernBusiness.whatsapp);
  url.searchParams.set('text','Hola, El Pollo. Quisiera consultar disponibilidad para '+service+' el '+day+' a las '+time.value+'.');
  status.textContent = 'Se abrió WhatsApp con tu solicitud. Revisá el mensaje antes de enviarlo.';
  window.open(url.href,'_blank','noopener,noreferrer');
});
