// SOLO PARA DEMOSTRACIONES. Se carga únicamente al abrir la página con ?demo al final del enlace.
// Personas inventadas: por eso cada notificación lleva el rótulo "Ejemplo". Las ventas reales van en config.js.
{
  const hace = min => new Date(Date.now() - min*60000).toISOString();
  CONFIG.ventas = [
    { nombre: "María Fernanda", ciudad: "Quito", fecha: hace(9) },
    { nombre: "Daniela Ríos", ciudad: "Medellín", fecha: hace(24) },
    { nombre: "Lucía Paredes", ciudad: "Lima", fecha: hace(47) },
    { nombre: "Carmen Salas", ciudad: "Guayaquil", fecha: hace(130) }
  ];
  CONFIG.hotmartUrl = "";
  const rotulo = Object.assign(document.createElement("small"), { textContent: "Ejemplo de demostración" });
  rotulo.style.cssText = "display:block;font-size:12px;font-weight:700;line-height:1.3;margin-bottom:2px";
  document.querySelector("#toast [role=status]").prepend(rotulo);
}
