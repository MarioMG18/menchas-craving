// ─────────────────────────────────────────────────────────────
// MENÚ COMPLETO
// Para cambiar un precio, busca el producto y cambia el valor.
// Formato de cada producto:  p('Nombre', '$ precio', 'Descripción opcional')
// ─────────────────────────────────────────────────────────────

const p = (nombre, precio, descripcion = '') => ({ nombre, precio, descripcion });

export const sabores = ['Brownie', 'Vainilla Chips', 'Maracuyá', 'Frutos del Bosque', 'Capuccino', 'Chocolate', 'Vainilla', 'Verano Tropical', 'Macadamia', 'Veteado de Mora', 'Tres Leches', 'Fresa', 'Napolitano', 'Ron con Pasas', 'Nata Maní', 'Mini Chips', 'Chicle'];

export const secciones = [
{ titulo: 'Lo del toque secreto', nota: '', productos: [
  p('Ensalada Personal', '$ 17.000', 'Fruta, queso y 2 porciones de helado'),
  p('Ensalada Grande', '$ 21.500', 'Fruta, queso y 3 porciones de helado'),
  p('Maracumango', '$ 12.500', 'Maracuyá, mango y el toque secreto que te hará feliz'),
  p('Salpihelado', '$ 12.500', 'Solo disponible sábados y domingos'),
  p('Banana Split', '$ 16.000', 'Banano, queso, chantillí y 3 porciones de helado'),
  p('Mr. Banano', '$ 10.000', 'Banano, salsa de la casa, Milo y queso') ] },
{ titulo: 'Mixes de fruta', nota: '', productos: [
  p('Copa Especial', '$ 14.000', 'Fruta, queso, crema y 1 porción de helado'),
  p('Copa de Frutas', '$ 10.000'),
  p('Canasta Especial', '$ 11.500', 'Fruta, queso, helado y canasta en galleta'),
  p('Canasta Encerezada', '$ 12.500', 'Cereza, queso, crema y 2 porciones de helado'),
  p('Cono Especial', '$ 12.500', 'Fruta, crema y helado') ] },
{ titulo: 'Helados', nota: '', productos: [
  p('Brownie con Helado', '$ 12.500', 'Brownie y 1 porción de helado'),
  p('Brownie Encanto', '$ 17.500', 'Brownie, fruta, queso, crema y 1 porción de helado'),
  p('Helado en Vaso', '$ 5.000', '2 porciones de helado'),
  p('Helado en Canasta', '$ 6.000', '2 porciones de helado'),
  p('Cono Sencillo', '$ 6.000', '2 porciones de helado'),
  p('Papas a la Francesa con Helado', '$ 13.500') ] },
{ titulo: 'Fresas', nota: '', productos: [
  p('Fresas con Crema', '$ 12.500'),
  p('Fresas con Crema y Helado', '$ 15.000'),
  p('Fresas con Chocolate', '$ 12.500'),
  p('Fresas con Crema y Chocolate', '$ 15.000') ] },
{ titulo: 'Malteadas', nota: '¡Tú eliges el sabor!', productos: [
  p('Malteada Sencilla', '$ 12.000'),
  p('Chiqui Malteada', '$ 14.000'),
  p('Malteada con Chantillí', '$ 18.500'),
  p('Malteada POP', '$ 20.000'),
  p('ConiMalteada', '$ 20.500'),
  p('Malteada Recargada', '$ 22.000', 'Contiene dos sabores de helado a tu elección'),
  p('Malteada Polet', '$ 23.000') ] },
{ titulo: 'Obleas', nota: '', productos: [
  p('XS', '$ 6.000', 'Arequipe, salsa y queso'),
  p('S', '$ 7.000', 'Arequipe, salsa, queso, maní o coco'),
  p('M', '$ 8.500', 'Arequipe, salsa, queso, chantillí y M&M'),
  p('L', '$ 9.500', 'Arequipe, salsa, queso, chantillí, fresa, banano, kiwi, maní o coco'),
  p('XL', '$ 12.500', 'Todo lo de la L más 1 porción de helado a tu elección') ] },
{ titulo: 'Granizados', nota: 'Sabores: maracuyá, mandarina, cereza, manzana verde, fresa, mora, mango, guanábana y sandía.', productos: [
  p('Granizado de Frutas', '$ 10.000'),
  p('Granizado Mayomba Mix', '$ 10.000'),
  p('Granizado Maracumango', '$ 10.000'),
  p('Granizado de Café Sencillo', '$ 12.000'),
  p('Granizado de Milo Sencillo', '$ 12.000'),
  p('Granizado de Café con Chantillí', '$ 14.000'),
  p('Granizado de Milo con Chantillí', '$ 14.000') ] },
{ titulo: 'Jugos y limonadas', nota: 'Jugos de fresa, mora, piña, uva, maracuyá, mango, mandarina, guanábana, sandía y cereza.', productos: [
  p('Jugo en Agua', '$ 5.000'),
  p('Jugo en Leche', '$ 6.000'),
  p('Limonada Cerezada', '$ 8.000'),
  p('Limonada de Coco', '$ 11.000'),
  p('Micheladas de la casa', '$ 13.000', 'Soda o ginger; frutos rojos, verdes o amarillos') ] },
{ titulo: 'Bebidas', nota: '', productos: [
  p('Aromática de Frutos Rojos', '$ 6.000'),
  p('Coca-Cola Personal', '$ 4.000'),
  p('Soda Personal', '$ 4.000'),
  p('Jugos Hit', '$ 3.500'),
  p('Squash', '$ 3.500'),
  p('Ginger (Canada Dry)', '$ 4.000'),
  p('Ginger (Canada Dry) Michelada', '$ 3.500'),
  p('Botella de Agua 600 ml', '$ 2.500'),
  p('Botella de Agua 300 ml', '$ 1.000') ] },
{ titulo: 'Adicionales', nota: '', productos: [
  p('Helado', '$ 3.000'),
  p('Queso', '$ 4.000'),
  p('Chantillí', '$ 3.000'),
  p('Granola', '$ 2.000'),
  p('Brownie', '$ 4.000') ] }
];
