// ─────────────────────────────────────────────────────────────
// PRODUCTOS DE LA PÁGINA DE INICIO
//
// FOTOS: guarda la foto en  public/img/productos/  y escribe su
// nombre en "imagen", por ejemplo:  imagen: '/img/productos/ensalada.jpg'
// Si "imagen" está vacío, se muestra el recuadro de espera.
// ─────────────────────────────────────────────────────────────

// Fotos que van rotando arriba, en la portada
export const portada = [
  { nombre: 'Ensalada de frutas', imagen: '/img/productos/ensalada-de-frutas-portada.webp' },
  { nombre: 'Canasta Especial', imagen: '/img/productos/canasta-especial-portada.webp' },
  { nombre: 'Malteadas', imagen: '/img/productos/malteada-portada.webp' },
];

// Cinta de "Nuestros productos" (los favoritos de los clientes)
// Solo van productos con foto. Para agregar uno, copia una línea y cámbiala.
export const destacados = [
  { nombre: 'Ensalada de frutas', precio: 'Desde $ 17.000', descripcion: 'Nuestro producto estrella: fruta, queso y helado.', imagen: '/img/productos/ensalada-de-frutas.webp' },
  { nombre: 'Canasta Especial', precio: '$ 11.500', descripcion: 'Fruta, queso, helado y canasta en galleta.', imagen: '/img/productos/canasta-especial.webp' },
  { nombre: 'Oblea Mencha’s XL', precio: '$ 12.500', descripcion: 'La más vendida: con fruta, chantillí y helado.', imagen: '/img/productos/oblea-xl.webp' },
  { nombre: 'Malteadas', precio: 'Desde $ 12.000', descripcion: 'Tú eliges el sabor entre 17 opciones de helado.', imagen: '/img/productos/malteada.webp' },
  { nombre: 'Brownie con Helado', precio: '$ 12.500', descripcion: 'Brownie y 1 porción de helado.', imagen: '/img/productos/brownie-con-helado.webp' },
  { nombre: 'Maracumango', precio: '$ 12.500', descripcion: 'Maracuyá, mango y el toque secreto que te hará feliz.', imagen: '/img/productos/maracumango.webp' },
  { nombre: 'Fresas con Crema', precio: 'Desde $ 12.500', descripcion: 'Con helado, chocolate o las dos.', imagen: '/img/productos/fresas-con-crema.webp' },
  { nombre: 'Salpihelado', precio: '$ 12.500', descripcion: 'Solo disponible sábados y domingos.', imagen: '/img/productos/salpihelado.webp' },
  { nombre: 'Papas a la Francesa con Helado', precio: '$ 13.500', descripcion: 'Papas a la francesa acompañadas de helado.', imagen: '/img/productos/papas-con-helado.webp' },
  { nombre: 'Granizado de Frutas', precio: '$ 10.000', descripcion: 'Nueve sabores para elegir. En la foto: mandarina.', imagen: '/img/productos/granizado-mandarina.webp' },
  { nombre: 'Granizado Mayomba Mix', precio: '$ 10.000', descripcion: 'En la foto, junto a uno de manzana verde.', imagen: '/img/productos/granizados-mayomba-manzana.webp' },
  { nombre: 'Micheladas de la casa', precio: '$ 13.000', descripcion: 'Soda o ginger; frutos rojos, verdes o amarillos.', imagen: '/img/productos/michelada.webp' },
];

// Producto de temporada.
// Mientras "nombre" esté vacío, la página muestra "Muy pronto…".
// Cuando tengan uno, llenen los tres campos.
export const temporada = {
  nombre: '',
  descripcion: '',
  precio: '',
};
