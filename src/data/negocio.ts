/**
 * DATOS DEL NEGOCIO — edita aquí teléfono, horarios y textos de contacto.
 * Todo lo marcado con `null` o "POR CONFIRMAR" aún no está definido por el negocio
 * y NO se muestra al público.
 */
export const negocio = {
  nombre: 'MARÉVIA',
  descriptor: 'Boutique Seafood',
  lema: 'Del mar a tu cocina',
  valores: ['Calidad', 'Sabor', 'Frescura', 'Confianza'],
  // Número para WhatsApp en formato internacional sin "+" ni espacios (México = 52).
  whatsapp: '523320939038',
  telefonoVisible: '33 2093 9038',
  telefonoLink: '+523320939038',
  pedidos: 'Pedidos de lunes a jueves',
  entregas: 'Entregas los viernes',
  // Entrega: "se puede acordar", sin zonas fijas. No inventar cobertura ni costos.
  notaEntrega: 'La entrega se acuerda contigo al confirmar tu pedido.',
  notaPrecios: 'Precios por kilo en pesos mexicanos. Sujetos a cambio.',
  empaque: 'Empacado al alto vacío',
  // Horario de atención y formas de pago: se acuerdan por WhatsApp (confirmado por el negocio).
  notaAtencion: 'Horario de atención y formas de pago: los acordamos contigo por WhatsApp.',
  // Por confirmar con el negocio (no se muestran): horario fijo, formas de pago fijas, mínimo de pedido.
  horarioAtencion: null as string | null,
  formasDePago: null as string | null,
  pedidoMinimo: null as string | null,
  // Enlaces de formularios Tally. Pega aquí la URL cuando los crees.
  tally: {
    embajadoras: null as string | null,
    alianzas: null as string | null,
  },
  redes: {
    instagram: null as string | null,
    facebook: null as string | null,
  },
} as const;

export type Negocio = typeof negocio;
