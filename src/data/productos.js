// ─────────────────────────────────────────────────────────────
// PRODUCTOS DE LA PÁGINA DE INICIO
//
// FOTOS: guarda la foto en  public/img/productos/  y escribe su
// nombre en "imagen", por ejemplo:  imagen: '/img/productos/ensalada.jpg'
// Si "imagen" está vacío, se muestra el recuadro de espera.
// ─────────────────────────────────────────────────────────────

// Fotos que van rotando arriba, en la portada
export const portada = [
  { nombre: 'Ensalada de frutas', imagen: '' },
  { nombre: 'Banana Split', imagen: '' },
  { nombre: 'Malteadas', imagen: '' },
  { nombre: 'Brownie Encanto', imagen: '' },
];

// Cinta de "Nuestros productos" (los favoritos de los clientes)
export const destacados = [
  { nombre: 'Ensalada de frutas', precio: 'Desde $ 17.000', descripcion: 'Nuestro producto estrella: fruta, queso y helado.', imagen: '' },
  { nombre: 'Mr. Banano', precio: '$ 10.000', descripcion: 'Banano, salsa de la casa, Milo y queso.', imagen: '' },
  { nombre: 'Banana Split', precio: '$ 16.000', descripcion: 'Banano, queso, chantillí y 3 porciones de helado.', imagen: '' },
  { nombre: 'Malteadas', precio: 'Desde $ 12.000', descripcion: 'Tú eliges el sabor entre 17 opciones de helado.', imagen: '' },
  { nombre: 'Oblea Mencha’s XL', precio: '$ 12.500', descripcion: 'La más vendida: con fruta, chantillí y helado.', imagen: '' },
  { nombre: 'Brownie Encanto', precio: '$ 17.500', descripcion: 'Brownie, fruta, queso, crema y helado.', imagen: '' },
  { nombre: 'Salpihelado', precio: '$ 12.500', descripcion: 'Disponible solo los fines de semana.', imagen: '' },
  { nombre: 'Paletería Crem Helado', precio: '[PRECIO]', descripcion: 'Paletas de todos los sabores para el calor del Caquetá.', imagen: '' },
];

// Producto de temporada.
// Mientras "nombre" esté vacío, la página muestra "Muy pronto…".
// Cuando tengan uno, llenen los tres campos.
export const temporada = {
  nombre: '',
  descripcion: '',
  precio: '',
};
