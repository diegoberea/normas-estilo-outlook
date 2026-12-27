// Aviso al enviar (Smart Alerts de Outlook). Se ejecuta cuando la persona pulsa Enviar.
// Lee el cuerpo del mensaje, quita el hilo citado y pasa el verificador en el propio equipo.
// Si hay prohibiciones, Outlook muestra el aviso y la persona decide si envía igualmente.
// Ante cualquier error se deja enviar: un fallo del complemento no debe retener un correo.
function alEnviarMensaje(event) {
  function dejarEnviar() { event.completed({ allowEvent: true }); }
  try {
    Office.context.mailbox.item.body.getAsync(Office.CoercionType.Text, function (r) {
      try {
        if (r.status !== Office.AsyncResultStatus.Succeeded) { dejarEnviar(); return; }
        var res = RevisarEstilo.revisar(RevisarEstilo.textoNuevo(r.value), { tipo: "correo" });
        if (res.veredicto === "revisar") {
          event.completed({ allowEvent: false, errorMessage: RevisarEstilo.resumen(res, 480) });
        } else {
          dejarEnviar();
        }
      } catch (e) { dejarEnviar(); }
    });
  } catch (e) { dejarEnviar(); }
}
if (typeof Office !== "undefined" && Office.actions && Office.actions.associate) {
  Office.actions.associate("alEnviarMensaje", alEnviarMensaje);
}
