/**
 * Contenido de las páginas de Embajadoras y Alianzas.
 * Las listas vacías NO se muestran. Agrega elementos cuando el negocio defina sus condiciones.
 * IMPORTANTE: no publicar comisiones, ganancias, zonas ni requisitos hasta confirmarlos.
 */
export const embajadoras = {
  beneficios: [] as { titulo: string; texto: string }[],
  requisitos: [] as string[],
};
export const alianzas = {
  tipos: [
    { titulo: 'Compra al mayoreo', texto: 'Para negocios que quieren abastecerse con MARÉVIA.' },
    { titulo: 'Distribución', texto: 'Para quienes desean distribuir nuestros productos en su zona o canal.' },
    { titulo: 'Colaboración', texto: 'Eventos, alianzas de marca u otras ideas para trabajar juntos.' },
  ],
};
