import { describe, it, expect } from 'vitest';
import { formatoMXN, totalPedido, lineasPedido, mensajePedido, urlWhatsApp } from './pedido';
import type { Producto } from '../data/productos';

const cat: Producto[] = [
  { id: 'pelado', nombre: 'Camarón Pelado', precio: 280, unidad: 'kg', imagen: 'x.svg', disponible: true },
  { id: 'seco', nombre: 'Camarón Seco', precio: 200, unidad: '1/2 kg', imagen: 'y.svg', disponible: true },
  { id: 'agotado', nombre: 'Camarón X', precio: 100, unidad: 'kg', imagen: 'z.svg', disponible: false },
];

describe('formatoMXN', () => {
  it('da formato de pesos sin decimales', () => {
    expect(formatoMXN(1250)).toBe('$1,250');
  });
});

describe('lineasPedido / totalPedido', () => {
  it('ignora cantidades 0, negativas, inválidas y productos no disponibles', () => {
    const l = lineasPedido(cat, { pelado: 2, seco: 0, agotado: 3, fantasma: 1, x: -1 as number });
    expect(l).toHaveLength(1);
    expect(l[0]).toMatchObject({ id: 'pelado', cantidad: 2, subtotal: 560 });
  });
  it('suma el total', () => {
    expect(totalPedido(cat, { pelado: 2, seco: 1 })).toBe(760);
  });
  it('redondea cantidades a enteros', () => {
    expect(totalPedido(cat, { pelado: 1.9 })).toBe(280);
  });
});

describe('mensajePedido', () => {
  it('incluye productos con su unidad, total estimado y campos para nombre y zona', () => {
    const m = mensajePedido(cat, { pelado: 2, seco: 1 });
    expect(m).toContain('2 kg · Camarón Pelado');
    expect(m).toContain('1 × ½ kg · Camarón Seco');
    expect(m).toContain('Total estimado: $760');
    expect(m).toContain('Mi nombre:');
    expect(m).toContain('Mi colonia o zona:');
  });
  it('sin productos devuelve un saludo genérico', () => {
    expect(mensajePedido(cat, {})).toMatch(/^Hola MARÉVIA/);
    expect(mensajePedido(cat, {})).not.toContain('Total estimado');
  });
});

describe('urlWhatsApp', () => {
  it('codifica el texto y usa el número internacional', () => {
    const u = urlWhatsApp('523320939038', 'Hola & adiós\nlínea 2');
    expect(u).toBe('https://wa.me/523320939038?text=Hola%20%26%20adi%C3%B3s%0Al%C3%ADnea%202');
  });
});
