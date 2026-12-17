/**
 * CATÁLOGO — para agregar, quitar o cambiar un producto o precio, edita esta lista.
 * `precio` es en pesos mexicanos por la `unidad` indicada.
 * Poner `disponible: false` oculta el botón de pedir sin borrar el producto.
 */
export type Unidad = 'kg' | '1/2 kg';

export interface Producto {
  id: string;
  nombre: string;
  precio: number;
  unidad: Unidad;
  /** Imagen en /public/img/productos/ */
  imagen: string;
  /** Texto breve aclaratorio SOLO si está confirmado por el negocio. */
  nota?: string;
  disponible: boolean;
}

export const productos: Producto[] = [
  { id: 'mariposa', nombre: 'Camarón Mariposa', precio: 290, unidad: 'kg', imagen: 'camaron-mariposa.svg', disponible: true },
  { id: 'pelado', nombre: 'Camarón Pelado', precio: 280, unidad: 'kg', imagen: 'camaron-pelado.svg', disponible: true },
  { id: 'cocido', nombre: 'Camarón Cocido', precio: 315, unidad: 'kg', imagen: 'camaron-cocido.svg', disponible: true },
  { id: 'chico-sc', nombre: 'Camarón Chico S/C', precio: 220, unidad: 'kg', imagen: 'camaron-chico.svg', nota: 'S/C = sin cabeza', disponible: true },
  { id: 'grande-sc', nombre: 'Camarón Grande S/C', precio: 245, unidad: 'kg', imagen: 'camaron-grande.svg', nota: 'S/C = sin cabeza', disponible: true },
  { id: 'seco', nombre: 'Camarón Seco', precio: 200, unidad: '1/2 kg', imagen: 'camaron-seco.svg', disponible: true },
];
