// programa.js

// Inicializar el mapa centrado en Colombia
const map = L.map('map').setView([4.628207228952713, -74.06605914084012], 16);

// Cargar la capa base de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Cargar archivo GPX y dibujarlo en el mapa
new L.GPX("Trayectoria.gpx", {
  async: true,
  marker_options: {
    startIconUrl: 'https://unpkg.com/leaflet-gpx@1.5.0/pin-icon-start.png',
    endIconUrl: 'https://unpkg.com/leaflet-gpx@1.5.0/pin-icon-end.png',
    shadowUrl: 'https://unpkg.com/leaflet-gpx@1.5.0/pin-shadow.png'
  },
  polyline_options: {
    color: 'red',
    weight: 5,
    opacity: 0.75
  }
}).on('loaded', function(e) {
  map.fitBounds(e.target.getBounds());
}).addTo(map);
