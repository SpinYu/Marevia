import type { Producto } from '../data/productos';

/** Cantidades pedidas por id de producto (unidades enteras: kilos, o paquetes de 1/2 kg). */
export type Cantidades = Record<string, number>;

export interface LineaPedido {
  id: string;
  nombre: string;
  unidad: Producto['unidad'];
  cantidad: number;
  subtotal: number;
}

export function formatoMXN(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function lineasPedido(catalogo: Producto[], cantidades: Cantidades): LineaPedido[] {
  const lineas: LineaPedido[] = [];
  for (const p of catalogo) {
    if (!p.disponible) continue;
    const c = Math.floor(Number(cantidades[p.id]));
    if (!Number.isFinite(c) || c <= 0) continue;
    lineas.push({ id: p.id, nombre: p.nombre, unidad: p.unidad, cantidad: c, subtotal: c * p.precio });
  }
  return lineas;
}

export function totalPedido(catalogo: Producto[], cantidades: Cantidades): number {
  return lineasPedido(catalogo, cantidades).reduce((s, l) => s + l.subtotal, 0);
}

function textoCantidad(l: LineaPedido): string {
  return l.unidad === 'kg' ? `${l.cantidad} kg` : `${l.cantidad} × ½ kg`;
}

export function mensajePedido(catalogo: Producto[], cantidades: Cantidades): string {
  const lineas = lineasPedido(catalogo, cantidades);
  if (lineas.length === 0) {
    return 'Hola MARÉVIA 👋 Quisiera información para hacer un pedido.';
  }
  const items = lineas.map((l) => `• ${textoCantidad(l)} · ${l.nombre}`).join('\n');
  const total = formatoMXN(lineas.reduce((s, l) => s + l.subtotal, 0));
  return [
    'Hola MARÉVIA 👋 Quiero hacer un pedido:',
    items,
    `Total estimado: ${total}`,
    '',
    'Mi nombre: ',
    'Mi colonia o zona: ',
  ].join('\n');
}

export function urlWhatsApp(numero: string, texto: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}
