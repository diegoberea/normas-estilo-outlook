// Panel lateral: revisa el mensaje abierto, en lectura o en redacción.
(function () {
  "use strict";
  function el(id) { return document.getElementById(id); }

  function pintar(res, asunto) {
    var puntos = RevisarEstilo.puntuacion(res);
    var nombres = { limpio: "Sin coincidencias", avisos: "Con avisos", revisar: "Revisar" };
    var v = el("veredicto");
    v.className = "veredicto " + res.veredicto;
    v.textContent = "";
    var p = document.createElement("span"); p.className = "puntos"; p.textContent = String(puntos);
    v.appendChild(p);
    v.appendChild(document.createTextNode(nombres[res.veredicto] + (res.motivo ? ": " + res.motivo : "")));
    el("meta").textContent = (asunto ? asunto + ". " : "") + res.palabras + " palabras, idioma " + res.idioma +
      (res.idioma_dudoso ? " (dudoso)" : "") + ".";
    var lista = el("lista");
    lista.textContent = "";
    res.incidencias.forEach(function (i) {
      var li = document.createElement("li"); li.className = i.nivel;
      var cod = document.createElement("span"); cod.className = "cod"; cod.textContent = i.codigo;
      var txt = document.createElement("span"); txt.className = "texto"; txt.textContent = i.texto;
      var alt = document.createElement("div"); alt.className = "alt"; alt.textContent = i.alternativa;
      li.appendChild(cod);
      li.appendChild(document.createTextNode(i.descripcion + ", línea " + i.linea + ": "));
      li.appendChild(txt);
      li.appendChild(alt);
      lista.appendChild(li);
    });
  }

  function error(mensaje) {
    el("veredicto").className = "veredicto";
    el("veredicto").textContent = mensaje;
    el("meta").textContent = "";
    el("lista").textContent = "";
  }

  function conAsunto(item, seguir) {
    if (typeof item.subject === "string") { seguir(item.subject); return; }          // lectura
    if (item.subject && item.subject.getAsync) {                                      // redacción
      item.subject.getAsync(function (r) { seguir(r.status === Office.AsyncResultStatus.Succeeded ? r.value : ""); });
      return;
    }
    seguir("");
  }

  function analizar() {
    var item = Office.context.mailbox.item;
    if (!item) { error("Seleccione un mensaje."); return; }
    conAsunto(item, function (asunto) {
      item.body.getAsync(Office.CoercionType.Text, function (r) {
        if (r.status !== Office.AsyncResultStatus.Succeeded) { error("No se pudo leer el mensaje."); return; }
        var texto = (asunto ? "Asunto: " + asunto + "\n\n" : "") + RevisarEstilo.textoNuevo(r.value);
        try {
          pintar(RevisarEstilo.revisar(texto, { tipo: "correo", portugal: el("portugal").checked }), asunto);
        } catch (e) { error("Error al revisar: " + e.message); }
      });
    });
  }

  Office.onReady(function () {
    el("revisar").onclick = analizar;
    el("portugal").onchange = analizar;
    try {
      Office.context.mailbox.addHandlerAsync(Office.EventType.ItemChanged, analizar);   // panel anclado
    } catch (e) { /* cliente sin anclaje */ }
    analizar();
  });
})();
