const modernBusiness = {
  "name": "El Pollo Autolavado y Lubricantes",
  "countryCode": "505",
  "localPhoneLength": 8,
  "address": "Costado sur del Cementerio Periférico, 1 cuadra abajo MD., Managua, Nicaragua",
  "phone": "+50581895507",
  "facebook": "https://www.facebook.com/profile.php?id=61574388246761",
  "instagram": "https://www.instagram.com/elpollolubricantesyautolavado/",
  "messenger": "https://m.me/61574388246761",
  "whatsapp": "https://wa.me/50581895507",
  "quote": "https://wa.me/50581895507?text=Hola%2C%20quisiera%20cotizar%20un%20servicio%20para%20mi%20veh%C3%ADculo.",
  "email": "mailto:jairomurillo016@gmail.com",
  "directory": "https://www.autoyas.com/NI/Managua/1109521892235907/El-Pollo--Autolavado-y-Lubricantes",
  "tiktok": "",
  "directions": "https://www.google.com/maps/dir/?api=1&destination=12.100914%2C-86.259145",
  "mapEmbed": "https://www.google.com/maps?q=12.100914,-86.259145&z=16&output=embed",
  "waze": "https://waze.com/ul?ll=12.100914%2C-86.259145&navigate=yes",
  "lubricantQuote": "https://wa.me/50581895507?text=Hola%2C+quisiera+consultar+por+aceite+y+filtros.%0AMarca%3A%0AModelo%3A%0AA%C3%B1o%3A%0ATipo+de+motor%3A%0AKilometraje%3A"
};
document.querySelectorAll('[data-contact]').forEach(link => {
  const field = link.dataset.contact;
  const value = modernBusiness[field];
  if (!value) return;
  link.href = field === 'phone' ? 'tel:' + value : value;
  link.hidden = false;
});

const businessAddress = document.getElementById('business-address');
if (businessAddress && modernBusiness.address) {
  businessAddress.textContent = modernBusiness.address;
}

const businessMap = document.getElementById('business-map');
if (businessMap && modernBusiness.mapEmbed) {
  businessMap.src = modernBusiness.mapEmbed;
  businessMap.hidden = false;
}
