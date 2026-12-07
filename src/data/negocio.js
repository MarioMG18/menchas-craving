// ─────────────────────────────────────────────────────────────
// DATOS DEL NEGOCIO
// Todo lo que aparece en varias páginas (WhatsApp, dirección,
// horario, redes) vive aquí. Si algo cambia, se cambia una sola vez.
// ─────────────────────────────────────────────────────────────

export const negocio = {
  nombre: "Mencha's Craving",
  nombreCompleto: "Heladería Mencha's Craving",
  lema: 'Antojos que se vuelven momentos felices.',
  ciudad: 'El Doncello, Caquetá',

  whatsapp: {
    numeroVisible: '+57 321 492 5300',
    // Número sin espacios ni signos, con el 57 de Colombia adelante
    enlace: 'https://wa.me/573214925300',
  },

  instagram: {
    usuario: '@Menchas.Craving_',
    enlace: 'https://www.instagram.com/menchas.craving_/',
  },

  facebook: {
    enlace: 'https://www.facebook.com/menchas.craving',
  },

  direccion: 'Transversal 6B #14-31',

  horario: {
    dias: 'Sábado a jueves',
    horas: '3:00 p. m. a 9:00 p. m.',
    cerrado: 'Viernes y festivos cerrado',
  },

  // Medios de pago (solo los nombres; los datos para transferir se envían por WhatsApp)
  mediosPago: ['Efectivo', 'Transferencia', 'Datáfono', 'Enlaces de pago'],

  // Apps de mapas para llegar (página "Más info")
  mapas: [
    { nombre: 'Google Maps', enlace: 'https://maps.app.goo.gl/9QcCzNxS6p7w22gs7' },
    {
      nombre: 'Mapas de Apple',
      enlace: 'https://maps.apple.com/?q=Transversal%206B%20%2314-31%2C%20El%20Doncello%2C%20Caquet%C3%A1',
    },
    {
      nombre: 'Waze',
      enlace: 'https://waze.com/ul?q=Transversal%206B%2014-31%20El%20Doncello%20Caquet%C3%A1&navigate=yes',
    },
  ],
};
