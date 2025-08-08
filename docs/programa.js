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
const fotos = [
  { archivo: 'imagen_1.jpeg', lat: 4.627546713967069, lon: -74.06610411805087 },
  { archivo: 'imagen_2.jpeg', lat: 4.626692241064179, lon: -74.06571341677932 },
  { archivo: 'imagen_3.jpeg', lat: 4.626289703068915, lon: -74.06614765622479 },
  { archivo: 'imagen_4.jpeg', lat: 4.627077675011142, lon: -74.06669897482806 },
  { archivo: 'imagen_5.jpeg', lat: 4.628073851885866, lon: -74.0671082606709 },
  { archivo: 'imagen_6.jpeg', lat: 4.628964114687512, lon: -74.06687222628706 },
  { archivo: 'imagen_7.jpeg', lat: 4.628911369777621, lon: -74.06644595590409 },
  { archivo: 'imagen_8.jpeg', lat: 4.6287259485707795, lon: -74.06587838740847 },
];
fotos.forEach(foto => {
  L.marker([foto.lat, foto.lon])
    .addTo(map)
    .bindPopup(`<img src="imagenes/${foto.archivo}" width="200"><br><b>${foto.archivo}</b>`);
});