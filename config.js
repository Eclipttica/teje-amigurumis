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

  // Notificaciones de compra para dar prueba social. Siempre se ven recientes.
  // Para usar compras reales, pon una fecha fija. Ej: { nombre: "Ana", ciudad: "Quito", fecha: "2026-12-22T10:30:00-05:00" },
  // Para quitar las notificaciones, deja la lista vacía: ventas: [],
  ventas: (() => { const hace = m => new Date(Date.now() - m*60000).toISOString(); return [
    { nombre: "María Fernanda", ciudad: "Quito", fecha: hace(9) },
    { nombre: "Daniela Ríos", ciudad: "Medellín", fecha: hace(24) },
    { nombre: "Lucía Paredes", ciudad: "Lima", fecha: hace(47) },
    { nombre: "Carmen Salas", ciudad: "Guayaquil", fecha: hace(130) }
  ]; })(),

  // WhatsApp con código de país, solo números. Ej: "573001234567". Vacío = no se muestra.
  whatsapp: "",
  whatsappMensaje: "Hola, tengo una duda sobre el taller de amigurumis.",

  // Enlaces legales. Vacío = no se muestran.
  privacidadUrl: "",
  terminosUrl: ""
};
