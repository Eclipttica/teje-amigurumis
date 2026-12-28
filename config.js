// EDITA SOLO ESTE ARCHIVO para cambiar precio, enlaces y fecha de la oferta.
window.CONFIG = {
  // Tu enlace de Hotmart. Todos los botones de compra llevan ahí.
  hotmartUrl: "https://go.hotmart.com/U108049095J?ap=02d7",

  // Debe ser el mismo que cobra Hotmart.
  simbolo: "$",
  precio: "30",
  moneda: "USD",

  // Precio anterior tachado. Úsalo solo si de verdad se vendió a ese valor. Vacío = no se muestra.
  precioAntes: "60",

  // Contador de 24 horas que se reinicia cada medianoche, según el país de quien visita. false = apagado.
  contadorDiario: true,

  // Fecha real de cierre de la oferta. Ej: "2027-01-15T23:59:00-05:00". Si la llenas, reemplaza al contador diario.
  finOferta: "",

  // Cupos que quedan DE VERDAD. Ej: "12". Vacío = no se muestra.
  cuposDisponibles: "",

  // Compras REALES para las notificaciones (máximo 30 días). Pide permiso para usar el nombre.
  // Ej: { nombre: "Ana", ciudad: "Quito", fecha: "2026-12-22T10:30:00-05:00" },
  ventas: [
  ],

  // WhatsApp con código de país, solo números. Ej: "573001234567". Vacío = no se muestra.
  whatsapp: "",
  whatsappMensaje: "Hola, tengo una duda sobre el taller de amigurumis.",

  // Enlaces legales. Vacío = no se muestran.
  privacidadUrl: "",
  terminosUrl: ""
};
