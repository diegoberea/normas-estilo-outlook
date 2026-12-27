// Generado por generar.py: listas.js + motor.js + eventos.js en un solo fichero. No editar a mano.
// Generado por generar.py a partir de listas/*.yml. No editar a mano.
var LISTAS_OZONA = {
 "es": {
  "actualizado": "2026-12-27",
  "titulos": [
   "contexto",
   "antecedentes",
   "resumen",
   "resumen ejecutivo",
   "puntos clave",
   "aspectos clave",
   "claves",
   "situación actual",
   "detalles",
   "propuesta",
   "próximos pasos",
   "siguientes pasos",
   "acciones",
   "acciones requeridas",
   "conclusión",
   "conclusiones",
   "cierre",
   "objetivo",
   "motivo"
  ],
  "entradas": [
   {
    "e": "claro, aquí tiene",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs",
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(¡)?claro[,!.]? aquí (tienes|tiene|está))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "por supuesto, aquí tiene",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs",
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:por supuesto[,!.]? aquí (tienes|tiene|está))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "aquí tiene una versión",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:aquí (tienes|tiene) (una|la|otra) versión|aquí (tienes|tiene) (un|el|otro) borrador|aquí (tienes|tiene) (el|tu|su) (correo|texto|mensaje) (revisado|corregido|mejorado|reescrito|solicitado))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "a continuación, le presento una versión",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs",
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:a continuación,? (te|le|os) (presento|dejo|comparto|muestro) (una|la|el|un) (versión|borrador|propuesta de (correo|texto|redacción))|versión (mejorada|revisada|pulida|más formal|más concisa|más breve) del? (correo|texto|mensaje))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "si quiere, puedo ajustar el tono",
    "c": "P2",
    "alt": "Eliminar: es el asistente ofreciendo otra versión.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:si (quieres|quiere|lo deseas|lo desea|lo prefieres|lo prefiere),? puedo (ajustar|adaptar|reescribir|redactar|acortar|ampliar|resumir|traducir|pulir)(lo|la|los|las)?(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))|si (quieres|quiere|lo deseas|lo desea|lo prefieres|lo prefiere),? puedo (cambiar el tono|darle otro tono|hacerlo más|preparar (otra|una) versión))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "¿quiere que ajuste el tono?",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "¿(quieres|quiere|deseas|desea) que (lo |la )?(ajuste|adapte|reescriba|acorte|amplíe|traduzca|resuma|pula)(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))|¿(quieres|quiere) que (te|le) (prepare|redacte) (otra|una) versión",
    "b": "gui"
   },
   {
    "e": "como modelo de lenguaje",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:como (modelo de lenguaje|inteligencia artificial|asistente de ia|ia,))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "mi fecha de corte de conocimiento",
    "c": "P2",
    "alt": "Eliminar y comprobar el dato.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:fecha de corte de (mi )?(conocimiento|entrenamiento)|mi (fecha de corte|última actualización)|hasta donde llegan mis datos)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "referencia técnica del asistente",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "oaicite|contentReference|turn\\d+(search|view|news)\\d+|utm_source=(chatgpt|openai)",
    "b": "gui",
    "ej": "contentReference[oaicite:0]"
   },
   {
    "e": "marcador sin rellenar",
    "c": "P2",
    "alt": "Rellenar con el dato real.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "\\[(nombre|apellido|cliente|empresa|fecha|cargo|proyecto|tu nombre|su nombre|destinatario|insertar|añadir)(?![a-záéíóúñ])[^\\]]{0,40}\\](?!\\()",
    "b": "gui",
    "ej": "Estimado [nombre del cliente]:"
   },
   {
    "e": "espero que este correo le encuentre bien",
    "c": "P8",
    "alt": "Saludo y motivo del correo.",
    "f": [
     "fundeu_encontrar",
     "gethumai",
     "humantext"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:espero que este (correo|mensaje|email|e-mail|mail)( electrónico)? (te|le|os|les) encuentre)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "confío en que este mensaje le encuentre bien",
    "c": "P8",
    "alt": "Saludo y motivo del correo.",
    "f": [
     "presend"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:confío en que este (correo|mensaje|email) (te|le|os|les) encuentre)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "es clave",
    "c": "A1",
    "alt": "Decir por qué importa.",
    "f": [
     "hastewire",
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(es|son|será|serán|resulta|resultan) clave|(factor|factores|punto|puntos|aspecto|aspectos|elemento|elementos|pieza|piezas|papel) clave|clave para)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fundamental",
    "c": "A1",
    "alt": "Decir por qué importa.",
    "f": [
     "hastewire",
     "intef"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:fundamental(es)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "crucial",
    "c": "A1",
    "alt": "Decir por qué importa.",
    "f": [
     "cantdetect",
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:crucial(es)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "esencial",
    "c": "A1",
    "alt": "Decir por qué importa.",
    "f": [
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:esencial(es)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "integral",
    "c": "A1",
    "alt": "Completo, o la lista de lo que incluye.",
    "f": [
     "tractomula",
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:integral(es)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "robusto",
    "c": "A1",
    "alt": "Decir qué aguanta y cuánto.",
    "f": [
     "gethumai",
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:robust[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "innovador",
    "c": "A1",
    "alt": "Nuevo. Decir qué cambia.",
    "f": [
     "cantdetect",
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:innovador(a|es|as)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "transformador",
    "c": "A1",
    "alt": "Decir qué cambia.",
    "f": [
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:transformador(a|es|as)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "significativo",
    "c": "A1",
    "alt": "Dar la cifra.",
    "f": [
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:significativ[oa]s?|significativamente)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "notable",
    "c": "A1",
    "alt": "Dar la cifra o el hecho.",
    "f": [
     "cantdetect",
     "theconversation"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:notables?|notablemente)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "invaluable",
    "c": "A1",
    "alt": "Decir qué aporta.",
    "f": [
     "intef"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:invaluables?|inestimables?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "holístico",
    "c": "A1",
    "alt": "Decir qué partes cubre.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:holístic[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "de vanguardia",
    "c": "A1",
    "alt": "Decir qué tiene de nuevo.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:de (vanguardia|última generación)|puntero)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "solución a medida",
    "c": "A1",
    "alt": "Decir qué se adapta.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:soluci(ón|ones) a medida|totalmente personalizad[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "potenciar",
    "c": "A2",
    "alt": "Mejorar, o el efecto concreto.",
    "f": [
     "gethumai",
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:potenci(ar|a|an|amos|ando|ará|arán))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fomentar",
    "c": "A2",
    "alt": "Decir qué se hace.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:foment(ar|a|an|amos|ando|ará|arán))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "optimizar",
    "c": "A2",
    "alt": "Decir qué mejora y cuánto.",
    "f": [
     "cantdetect",
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:optimi(zar|za|zan|zamos|zando|zará|zarán))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "impulsar",
    "c": "A2",
    "alt": "Decir qué se hace.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:impuls(ar|a|an|amos|ando|ará|arán))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "abordar",
    "c": "A2",
    "alt": "Tratar, resolver, revisar.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:abord(ar|a|an|amos|ando|ará|arán))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fortalecer",
    "c": "A2",
    "alt": "Decir qué cambia.",
    "f": [
     "cantdetect"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:fortale(cer|ce|cen|cemos|ciendo|cerá|cerán))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "subrayar",
    "c": "A2",
    "alt": "Decir el hecho.",
    "f": [
     "cantdetect"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:subray(ar|a|an|amos|ando)|enfati(zar|za|zan|zando))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "alinear con",
    "c": "A2",
    "alt": "Cumplir, seguir, coincidir con.",
    "f": [
     "cantdetect"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:aline(ar|a|an|amos|ando|ad[oa]s?) con)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "promoviendo",
    "c": "A2",
    "alt": "Verbo conjugado en frase aparte.",
    "f": [
     "cantdetect"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:promoviendo|contribuyendo a|destacando)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "desempeña un papel",
    "c": "A2",
    "alt": "Decir qué hace.",
    "f": [
     "gethumai",
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:desempeñ(a|an|ar) un (papel|rol)( [\\p{L}\\p{N}_]+)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "adentrarse en",
    "c": "A2",
    "alt": "Explicar, ver, analizar.",
    "f": [
     "gethumai",
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(adentr|sumerg)(arse|arnos|irse|irnos|amos|imos) en|profundi(zar|za|zamos|zando) en)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "navegar la complejidad",
    "c": "A2",
    "alt": "Gestionar, resolver.",
    "f": [
     "stopslop",
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:navegar (por )?(la|las|los|el) (complejidad|complejidades|desafíos|retos|cambios|incertidumbre))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "aprovechar el potencial",
    "c": "A2",
    "alt": "Decir qué se consigue.",
    "f": [
     "tractomula"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(aprovechar|desbloquear|liberar|maximizar) (todo )?(el|su) potencial)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "aportar valor",
    "c": "A2",
    "alt": "Decir qué se entrega.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(aportar?|añadir|generar?|aportamos|generamos) (un )?(gran |mayor )?valor( añadido)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "cabe destacar que",
    "c": "A3",
    "alt": "Borrar y empezar por el dato.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:cabe (destacar|señalar|mencionar|resaltar|recordar))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "es importante señalar que",
    "c": "A3",
    "alt": "Borrar y empezar por el dato.",
    "f": [
     "gethumai",
     "intef",
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:es (importante|fundamental|crucial|esencial|necesario|relevante) (señalar|destacar|tener en cuenta|recordar|mencionar|subrayar|resaltar|matizar|entender))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "vale la pena mencionar",
    "c": "A3",
    "alt": "Borrar y empezar por el dato.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:vale la pena (mencionar|destacar|señalar|recordar)|conviene (destacar|señalar|recordar))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "es fundamental para",
    "c": "A3",
    "alt": "Decir qué pasa si no se hace.",
    "f": [
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(es|resulta) (fundamental|crucial|clave|esencial) (para|que))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "sin lugar a dudas",
    "c": "A3",
    "alt": "Quitar, o dar la prueba.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:sin (lugar a )?dudas?|indudablemente|innegablemente)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "en este sentido",
    "c": "A3",
    "alt": "Quitar.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:en este (sentido|contexto))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "no solo... sino también",
    "c": "A4",
    "alt": "Afirmar las dos cosas con \"y\", o solo la segunda.",
    "f": [
     "hastewire",
     "gethumai",
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:no (solo|sólo|solamente|únicamente)(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))[^.\\n]{0,120}(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))sino( que)?( también)?)(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "no solo cubre la sede, sino también el centro de datos"
   },
   {
    "e": "no es solo",
    "c": "A4",
    "alt": "Afirmar directamente lo que es.",
    "f": [
     "hastewire",
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:no (es|son|se trata) (solo|sólo|solamente|únicamente|simplemente)(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_])))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "no se trata de... sino de",
    "c": "A4",
    "alt": "Afirmar directamente lo segundo.",
    "f": [
     "stopslop",
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:no se trata de(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))[^.\\n]{0,100}(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))sino de)(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "no se trata de cumplir, sino de mejorar"
   },
   {
    "e": "no es X, es Y",
    "c": "A4",
    "alt": "Afirmar directamente lo segundo.",
    "f": [
     "wikipedia_signs",
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:no (es|son) (un|una|unos|unas|el|la|los|las) [^.,;\\n]{1,50}[,;] (es|son) (un|una|unos|unas|el|la|los|las|algo))(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "No es un problema, es una oportunidad"
   },
   {
    "e": "es más que un X",
    "c": "A4",
    "alt": "Decir qué es.",
    "f": [
     "semlerolero"
    ],
    "p": "(es|son) (mucho )?más que (un|una|unos|unas) [\\p{L}\\p{N}_]+[,:;]",
    "b": "gui",
    "ej": "es más que un informe:"
   },
   {
    "e": "va más allá de",
    "c": "A4",
    "alt": "Decir qué incluye.",
    "f": [
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(va|van|ir) (mucho )?más allá de)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "Además,",
    "c": "A6",
    "alt": "Quitar si la relación se entiende sola.",
    "f": [
     "hastewire",
     "gethumai"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)Además,",
    "b": "gum"
   },
   {
    "e": "Asimismo,",
    "c": "A6",
    "alt": "Quitar, o \"también\".",
    "f": [
     "gethumai",
     "tractomula"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Asimismo|Adicionalmente|Igualmente),",
    "b": "gum"
   },
   {
    "e": "Por otro lado,",
    "c": "A6",
    "alt": "Quitar si no hay un primer lado.",
    "f": [
     "gethumai"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)Por (otro lado|otra parte),",
    "b": "gum"
   },
   {
    "e": "No obstante,",
    "c": "A6",
    "alt": "Quitar el conector o partir la frase.",
    "f": [
     "hastewire",
     "gethumai"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(No obstante|Sin embargo),",
    "b": "gum"
   },
   {
    "e": "Por lo tanto,",
    "c": "A6",
    "alt": "\"Por eso\", o quitar.",
    "f": [
     "theconversation"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Por lo tanto|Por consiguiente|En consecuencia|Por ende),",
    "b": "gum"
   },
   {
    "e": "en el mundo actual",
    "c": "A7",
    "alt": "Empezar por un hecho del cliente.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:en (el|un) (mundo|entorno|contexto|panorama|escenario) (actual|digital|empresarial|cada vez más [\\p{L}\\p{N}_]+))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "en la era digital",
    "c": "A7",
    "alt": "Empezar por un hecho del cliente.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:en (la|plena) era (digital|de la [\\p{L}\\p{N}_]+))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "en resumen,",
    "c": "A8",
    "alt": "Terminar sin resumir.",
    "f": [
     "intef",
     "gethumai"
    ],
    "p": "en (resumen|síntesis|suma),",
    "b": "gui"
   },
   {
    "e": "en conclusión",
    "c": "A8",
    "alt": "Terminar sin resumir.",
    "f": [
     "intef",
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:en conclusión|para concluir|como conclusión)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "en definitiva",
    "c": "A8",
    "alt": "Terminar sin resumir.",
    "f": [
     "hastewire",
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:en definitiva|en última instancia|al fin y al cabo)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "no es una opción, es una necesidad",
    "c": "A8",
    "alt": "Eliminar.",
    "f": [
     "gethumai"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(ya )?no es una opción[,;:.] (es|sino) una (necesidad|obligación))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "un futuro prometedor",
    "c": "A8",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:futuro (prometedor|brillante)|el camino (a seguir|hacia))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "los expertos coinciden",
    "c": "A10",
    "alt": "Citar la fuente o eliminar.",
    "f": [
     "wikipedia_signs",
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(los|muchos|diversos|numerosos) (expertos|especialistas|analistas|estudios|informes) (coinciden|señalan|demuestran|indican|apuntan|sugieren|afirman|revelan))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "está demostrado que",
    "c": "A10",
    "alt": "Citar la fuente o eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:está (demostrado|comprobado|ampliamente reconocido) que|es bien sabido que)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "podría potencialmente",
    "c": "A11",
    "alt": "Afirmar lo que se sabe y decir qué falta por confirmar.",
    "f": [
     "humanizer"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(podría|podrían|puede|pueden) (potencialmente|posiblemente|eventualmente|llegar a))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "en cierta medida",
    "c": "A11",
    "alt": "Cuantificar o quitar.",
    "f": [
     "humanizer"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:en (cierta|gran|buena) medida|hasta cierto punto)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "por favor, encuentre adjunto",
    "c": "A13",
    "alt": "Le adjunto.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(por favor,? )?(encuentre|encuentra|encontrará|encontrarás) adjunt[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "siéntase libre de",
    "c": "A13",
    "alt": "No dude en, o nada.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(siéntase|siéntete|sentíos) libres? de)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "en orden a",
    "c": "A13",
    "alt": "Para.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:en orden a|con el fin de poder)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "hacer sentido",
    "c": "A13",
    "alt": "Tener sentido.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(hace|hacen|hacer|haga) sentido)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "excelente pregunta",
    "c": "A14",
    "alt": "Eliminar y responder.",
    "f": [
     "wikipedia_signs",
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(excelente|gran|buena|muy buena) (pregunta|observación|punto))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "me complace compartir",
    "c": "A14",
    "alt": "Decir la noticia.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(me|nos) (complace|alegra|entusiasma|emociona|encanta) (enormemente |mucho )?(compartir|comunicar|informar|presentar|poder))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "estaré encantado de",
    "c": "A14",
    "alt": "Decir qué se hará y cuándo.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(estaré|estaremos|estaría|estaríamos) encantad[oa]s? de)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "agradezco sinceramente",
    "c": "A14",
    "alt": "Gracias por, y el motivo concreto.",
    "f": [
     "zavus"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(agradezco|agradecemos|aprecio|apreciamos) (sinceramente|enormemente|profundamente|de verdad))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "quedo a su disposición",
    "c": "A15",
    "alt": "Una sola fórmula de cierre.",
    "f": [
     "humantext"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:qued(o|amos) a (su|tu|vuestra) (entera |completa )?disposición)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "no dude en contactarme",
    "c": "A15",
    "alt": "Una sola fórmula de cierre.",
    "f": [
     "humantext"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:no (dude|dudes|duden|dudéis) en (contactar|escribir|llamar|poner|consultar|preguntar)[\\p{L}\\p{N}_]*)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "para cualquier duda, quedo",
    "c": "A15",
    "alt": "Una sola fórmula de cierre.",
    "f": [
     "humantext"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(para|ante) cualquier (duda|consulta|pregunta|cuestión),? (quedo|quedamos|estoy|estamos|no dud[\\p{L}\\p{N}_]+|aquí|me tiene|nos tiene)|si (tiene|tienes|surge) cualquier (duda|consulta|pregunta|cuestión))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "quedo atento a sus",
    "c": "A15",
    "alt": "Una sola fórmula de cierre.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:qued(o|amos) (atent[oa]s?|a la espera|pendientes?) (a|de) (su|tu|sus|tus))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "espero su respuesta",
    "c": "A15",
    "alt": "Decir qué se necesita y para cuándo.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:((espero|esperamos) (su|tu|vuestra)|a la espera de (su|tu)) (respuesta|confirmación)(?! (antes|para el|hasta|el (lunes|martes|miércoles|jueves|viernes|día|\\d))))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "gracias de antemano",
    "c": "A15",
    "alt": "Una sola fórmula de cierre.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:gracias de antemano|agradeciendo de antemano)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "espero que le sirva",
    "c": "A15",
    "alt": "Una sola fórmula de cierre.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:espero que (te|le|os|les) (sirva|sea útil|sea de ayuda|sea de utilidad|ayude))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   }
  ]
 },
 "pt": {
  "actualizado": "2026-12-27",
  "titulos": [
   "contexto",
   "enquadramento",
   "resumo",
   "resumo executivo",
   "sumário executivo",
   "pontos-chave",
   "pontos principais",
   "situação atual",
   "detalhes",
   "proposta",
   "próximos passos",
   "passos seguintes",
   "ações",
   "ações necessárias",
   "conclusão",
   "conclusões",
   "objetivo"
  ],
  "entradas": [
   {
    "e": "claro, aqui está",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs",
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(claro|com certeza|certamente)[,!.]? aqui (está|estão|tem|vai))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "aqui está uma versão",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:aqui (está|tem|vai) (uma|a|um|o) (versão|rascunho|proposta|e-mail|email|resposta))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "se quiser, posso ajustar o tom",
    "c": "P2",
    "alt": "Eliminar: é o assistente a oferecer outra versão.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:se (quiser|quiseres|preferir|preferires|desejar),? posso (ajustar|adaptar|reescrever|encurtar|resumir|traduzir|alterar o tom|mudar o tom|preparar (outra|uma) versão|torná-lo mais))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "referência técnica do assistente",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "oaicite|contentReference|turn\\d+(search|view|news)\\d+|utm_source=(chatgpt|openai)",
    "b": "gui",
    "ej": "contentReference[oaicite:0]"
   },
   {
    "e": "segue uma versão melhorada",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs",
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(segue|apresento|partilho) (abaixo |a seguir )?(uma|a) versão (melhorada|revista|mais formal|mais concisa|mais curta)|versão (melhorada|revista) do (e-mail|email|texto))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "como modelo de linguagem",
    "c": "P2",
    "alt": "Eliminar.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:como (modelo de linguagem|inteligência artificial|assistente de ia))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "marcador por preencher",
    "c": "P2",
    "alt": "Preencher com o dado real.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "\\[(nome|apelido|cliente|empresa|data|cargo|projeto|o seu nome|destinatário|inserir)(?![a-záéíóúãõç])[^\\]]{0,40}\\](?!\\()",
    "b": "gui",
    "ej": "Caro [nome do cliente],"
   },
   {
    "e": "espero que este e-mail o encontre bem",
    "c": "P8",
    "alt": "Saudação e motivo do e-mail.",
    "f": [
     "graciano",
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:espero que est[ea] (e-mail|email|mensagem|correio)( eletrónico| eletrônico)? (o|a|os|as|te|vos|lhe) encontre)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fundamental",
    "c": "A1",
    "alt": "Dizer porque importa.",
    "f": [
     "hastewire",
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:fundamenta(l|is))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "essencial",
    "c": "A1",
    "alt": "Dizer porque importa.",
    "f": [
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:essencia(l|is))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "crucial",
    "c": "A1",
    "alt": "Dizer porque importa.",
    "f": [
     "semlerolero",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:crucia(l|is))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "robusto",
    "c": "A1",
    "alt": "Completo, fiável, sólido, ou o dado.",
    "f": [
     "iahumaniza"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:robust[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "inovador",
    "c": "A1",
    "alt": "Novo. Dizer o que muda.",
    "f": [
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:inovador(a|es|as)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "abrangente",
    "c": "A1",
    "alt": "Dizer o que cobre.",
    "f": [
     "semlerolero",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:abrangentes?|holístic[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "expressivo",
    "c": "A1",
    "alt": "Escrever quanto.",
    "f": [
     "semlerolero",
     "folha"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:expressiv[oa]s?|significativ[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "transformador",
    "c": "A1",
    "alt": "Dizer o que muda.",
    "f": [
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:transformador(a|es|as)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "alavancar",
    "c": "A2",
    "alt": "Aumentar, melhorar, usar.",
    "f": [
     "iahumaniza",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:alavanc(ar|a|am|amos|ando)|potencializ(ar|a|am|ando)|potenci(ar|a|am|ando))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fortalecer",
    "c": "A2",
    "alt": "Dizer o que muda.",
    "f": [
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:fortale(cer|ce|cem|cemos|cendo))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "contribui para",
    "c": "A2",
    "alt": "Dizer o efeito.",
    "f": [
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:contribu(i|em|ir|indo) para)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fomentar",
    "c": "A2",
    "alt": "Dizer o que se faz.",
    "f": [
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:foment(ar|a|am|amos|ando)|impulsion(ar|a|am|ando))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "desempenha um papel",
    "c": "A2",
    "alt": "Dizer o que a coisa faz.",
    "f": [
     "semlerolero",
     "iahumaniza"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:desempenh(a|am|ar) um papel( [\\p{L}\\p{N}_]+)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "mergulhar em",
    "c": "A2",
    "alt": "Entender, ver de perto, estudar.",
    "f": [
     "iahumaniza",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:mergulh(ar|amos|ando) (fundo )?(em|no|na|nos|nas)|aprofund(ar|amos|ando)(-se)? (em|no|na))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "navegar pelos desafios",
    "c": "A2",
    "alt": "Lidar com, enfrentar.",
    "f": [
     "iahumaniza"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:naveg(ar|ando) (por|pel[oa]s?) (desafios|mudanças|complexidades?|nuances))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "desbloquear o potencial",
    "c": "A2",
    "alt": "Dizer o que se consegue.",
    "f": [
     "iahumaniza"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(desbloquear|libertar|liberar|maximizar) (todo )?o (seu )?potencial)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "agregar valor",
    "c": "A2",
    "alt": "Dizer o que se entrega.",
    "f": [
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(agregar|acrescentar|gerar|entregar|criar) valor)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "jornada de transformação",
    "c": "A2",
    "alt": "Processo, percurso, ou o nome concreto.",
    "f": [
     "iahumaniza",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:jornada (de|do|da) [\\p{L}\\p{N}_]+)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "no cenário atual",
    "c": "A2",
    "alt": "Dizer o que mudou.",
    "f": [
     "hastewire",
     "iahumaniza"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(no|neste|nesse) cenário( atual)?|cenário em constante (evolução|mudança))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "é importante destacar que",
    "c": "A3",
    "alt": "Apagar e começar pelo dado.",
    "f": [
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:é (importante|fundamental|essencial|crucial|preciso|interessante) (destacar|ressaltar|salientar|notar|lembrar|mencionar|sublinhar|referir|ter em mente|levar em consideração|compreender|entender))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "vale ressaltar que",
    "c": "A3",
    "alt": "Apagar e começar pelo dado.",
    "f": [
     "semlerolero",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:vale (a pena )?(ressaltar|destacar|lembrar|notar|mencionar|sublinhar|salientar|referir))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "cabe destacar que",
    "c": "A3",
    "alt": "Apagar e começar pelo dado.",
    "f": [
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(cabe|convém|importa) (destacar|ressaltar|salientar|referir|notar))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "é fundamental para",
    "c": "A3",
    "alt": "Dizer o que acontece se não se fizer.",
    "f": [
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:é (fundamental|essencial|crucial) (para|que))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "nesse contexto",
    "c": "A3",
    "alt": "Cortar.",
    "f": [
     "hastewire",
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(nesse|neste) (contexto|sentido))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "sem dúvida",
    "c": "A3",
    "alt": "Cortar, ou dar a prova.",
    "f": [
     "semlerolero",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:sem (sombra de )?dúvidas?|indubitavelmente|inegavelmente)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "não apenas... mas também",
    "c": "A4",
    "alt": "Afirmar as duas coisas com \"e\", ou só a segunda.",
    "f": [
     "hastewire",
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:não (apenas|só|somente)(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))[^.\\n]{0,120}(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))(mas|como) também)(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "não apenas cumpre o regulamento, mas também reforça a equipa"
   },
   {
    "e": "não é apenas",
    "c": "A4",
    "alt": "Afirmar diretamente o que é.",
    "f": [
     "hastewire",
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:não (é|são|se trata) (apenas|só|somente)(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_])))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "não se trata de... mas de",
    "c": "A4",
    "alt": "Afirmar diretamente a segunda parte.",
    "f": [
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:não se trata de(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))[^.\\n]{0,100}(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))mas (sim )?de)(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "não se trata de cumprir, mas de melhorar"
   },
   {
    "e": "vai muito além de",
    "c": "A4",
    "alt": "Dizer o que inclui.",
    "f": [
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(vai|vão|ir) (muito )?além (de|do|da|dos|das))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "Além disso,",
    "c": "A6",
    "alt": "Cortar, ou \"também\".",
    "f": [
     "hastewire",
     "semlerolero"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Além disso|Ademais|Adicionalmente),",
    "b": "gum"
   },
   {
    "e": "No entanto,",
    "c": "A6",
    "alt": "Tirar o conector ou separar a frase.",
    "f": [
     "semlerolero",
     "iahumaniza"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(No entanto|Contudo|Todavia|Entretanto),",
    "b": "gum"
   },
   {
    "e": "Dessa forma,",
    "c": "A6",
    "alt": "\"Assim\", ou cortar.",
    "f": [
     "semlerolero",
     "iahumaniza"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Dess[ae]|Dest[ae]) (forma|modo|maneira),",
    "b": "gum"
   },
   {
    "e": "Por outro lado,",
    "c": "A6",
    "alt": "Cortar se não houver um primeiro lado.",
    "f": [
     "semlerolero"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Por outro lado|Em contrapartida|Por sua vez),",
    "b": "gum"
   },
   {
    "e": "Portanto,",
    "c": "A6",
    "alt": "\"Por isso\", ou cortar.",
    "f": [
     "semlerolero"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Portanto|Por conseguinte|Consequentemente|Assim sendo|Sendo assim),",
    "b": "gum"
   },
   {
    "e": "no mundo atual",
    "c": "A7",
    "alt": "Começar por um facto do cliente.",
    "f": [
     "iahumaniza"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:no (mundo|cenário|contexto|panorama) (atual|digital|empresarial)|nos dias de hoje)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "num mundo cada vez mais",
    "c": "A7",
    "alt": "Começar por um facto do cliente.",
    "f": [
     "iahumaniza",
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(num|em um) (mundo|mercado|contexto) cada vez mais)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "com o avanço da tecnologia",
    "c": "A7",
    "alt": "Começar por um facto do cliente.",
    "f": [
     "semlerolero",
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:com o avanço (da|das) tecnologias?|na era digital)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "em resumo,",
    "c": "A8",
    "alt": "Terminar sem resumir.",
    "f": [
     "iahumaniza",
     "semlerolero"
    ],
    "p": "em (resumo|suma|síntese),",
    "b": "gui"
   },
   {
    "e": "em conclusão",
    "c": "A8",
    "alt": "Terminar sem resumir.",
    "f": [
     "semlerolero"
    ],
    "p": "em conclusão|concluindo,|para concluir",
    "b": "gui"
   },
   {
    "e": "em última análise",
    "c": "A8",
    "alt": "Terminar sem resumir.",
    "f": [
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:em última (análise|instância)|diante de tudo isso)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "apesar dos desafios",
    "c": "A8",
    "alt": "Eliminar.",
    "f": [
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:apesar dos desafios|futuro promissor|é só o começo)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "os especialistas concordam",
    "c": "A10",
    "alt": "Nomear a fonte ou cortar a frase.",
    "f": [
     "semlerolero"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(os|muitos|diversos|vários) (especialistas|peritos|estudos|dados|relatórios) (concordam|apontam|mostram|indicam|revelam|sugerem|afirmam))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "pode potencialmente",
    "c": "A11",
    "alt": "Afirmar o que se sabe e dizer o que falta confirmar.",
    "f": [
     "humanizer"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(pode|podem|poderia|poderiam) (potencialmente|eventualmente|possivelmente))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "excelente pergunta",
    "c": "A14",
    "alt": "Eliminar e responder.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(excelente|ótima|óptima|boa) (pergunta|questão|observação))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "é com grande prazer",
    "c": "A14",
    "alt": "Dar a notícia.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:é com (grande|enorme|muito) (prazer|satisfação|entusiasmo))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fico à disposição",
    "c": "A15",
    "alt": "Uma só fórmula de fecho.",
    "f": [
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:fic(o|amos) (à|ao) (sua |seu |inteira )?(disposição|dispor))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "para qualquer dúvida",
    "c": "A15",
    "alt": "Uma só fórmula de fecho.",
    "f": [
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(para|em caso de|se tiver|se surgir) (qualquer|alguma) (dúvida|questão))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "não hesite em contactar",
    "c": "A15",
    "alt": "Uma só fórmula de fecho.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:não hesit(e|es|em) em (contactar|contatar|escrever|ligar)[\\p{L}\\p{N}_]*)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "agradeço desde já",
    "c": "A15",
    "alt": "Uma só fórmula de fecho.",
    "f": [
     "graciano"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:agrade(ço|cemos) desde já|desde já agrade(ço|cemos)|obrigad[oa] desde já)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "espero que ajude",
    "c": "A15",
    "alt": "Uma só fórmula de fecho.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:espero que (isto |isso )?(ajude|seja útil|lhe seja útil|te seja útil))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "fico a aguardar",
    "c": "A15",
    "alt": "Dizer o que é preciso e para quando.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:fic(o|amos) (a aguardar|no aguardo|aguardando))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "o time (equipa)",
    "c": "V1",
    "alt": "Preferência de português europeu: equipa.",
    "f": [
     "priberam_time"
    ],
    "p": "(o|a|nosso|nossa|seu|sua|do|da) (time|equipe)(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))",
    "b": "gui",
    "ej": "o nosso time"
   },
   {
    "e": "usuário (utilizador)",
    "c": "V1",
    "alt": "Preferência de português europeu: utilizador (informática) ou utente (serviços).",
    "f": [
     "acl_usuario"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:usuári[oa]s?)(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "os usuários"
   },
   {
    "e": "estamos analisando",
    "c": "V1",
    "alt": "Preferência de português europeu: estar a + infinitivo (estamos a analisar).",
    "f": [
     "ciberduvidas_gerundio"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(estou|está|estamos|estão) [\\p{L}\\p{N}_]{2,}(ando|endo|indo))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "contato / contatar",
    "c": "V1",
    "alt": "Preferência de português europeu: contacto, contactar.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:contat(o|os|ar|e|ei|amos))(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "entre em contato"
   },
   {
    "e": "arquivo em anexo (ficheiro)",
    "c": "V1",
    "alt": "Preferência de português europeu: ficheiro.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(em anexo|anexo|envio|segue|seguem|abrir|baixar|descarregar|guardar|salvar) (o|os|um|este|estes)? ?arquivos?|arquivos? (em anexo|anexo|pdf|excel|word))(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "segue o arquivo"
   },
   {
    "e": "planejamento",
    "c": "V1",
    "alt": "Preferência de português europeu: planeamento, gerir, gestão.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:planej[\\p{L}\\p{N}_]+|gerenci[\\p{L}\\p{N}_]+)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   }
  ]
 },
 "en": {
  "actualizado": "2026-12-27",
  "titulos": [
   "context",
   "background",
   "summary",
   "executive summary",
   "overview",
   "key points",
   "key takeaways",
   "current status",
   "details",
   "proposal",
   "next steps",
   "action items",
   "conclusion",
   "objective",
   "tl;dr"
  ],
  "entradas": [
   {
    "e": "Certainly! Here's",
    "c": "P2",
    "alt": "Delete.",
    "f": [
     "pangram",
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(certainly|sure|of course|absolutely)[!,.]? here(’|')?s)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "here's a draft",
    "c": "P2",
    "alt": "Delete.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:here(’|')?s (a|an|the|your) (draft|version|revised|polished|email|response|reply))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "let me know if you'd like me to adjust the tone",
    "c": "P2",
    "alt": "Delete: the assistant is offering another version.",
    "f": [
     "pangram",
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(let me know if you(’|')?d like|would you like|do you want) (me to )?(adjust|rewrite|shorten|expand|tweak|refine|rephrase|polish|make it|change the tone|another version|a (shorter|longer|more formal|more casual) version))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "assistant technical residue",
    "c": "P2",
    "alt": "Delete.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "oaicite|contentReference|turn\\d+(search|view|news)\\d+|utm_source=(chatgpt|openai)",
    "b": "gui",
    "ej": "contentReference[oaicite:0]"
   },
   {
    "e": "as an AI language model",
    "c": "P2",
    "alt": "Delete.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:as an? (ai|large) language model|as an ai (assistant|model|chatbot))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "as of my last update",
    "c": "P2",
    "alt": "Delete and check the fact.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:as of my (last|latest) (update|training)|my knowledge cutoff)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "unfilled placeholder",
    "c": "P2",
    "alt": "Fill in the real detail.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "\\[(name|first name|last name|client|company|date|title|project|your name|recipient|insert)(?![a-z])[^\\]]{0,40}\\](?!\\()",
    "b": "gui",
    "ej": "Dear [Client Name],"
   },
   {
    "e": "I hope this email finds you well",
    "c": "P8",
    "alt": "Greeting, then the reason for writing.",
    "f": [
     "presend",
     "zavus",
     "analystacademy"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(i )?(hope|trust) this (email|message|e-mail|note) finds you)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "pivotal",
    "c": "A1",
    "alt": "Say why it matters.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:pivotal|crucial|paramount)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "robust",
    "c": "A1",
    "alt": "Say what it withstands.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:robust)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "seamless",
    "c": "A1",
    "alt": "Say what works without manual steps.",
    "f": [
     "presend"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:seamless(ly)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "comprehensive",
    "c": "A1",
    "alt": "List what it covers.",
    "f": [
     "ozona"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:comprehensive|holistic)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "vibrant",
    "c": "A1",
    "alt": "Give the detail.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:vibrant|intricate|meticulous(ly)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "valuable insights",
    "c": "A1",
    "alt": "Say what was learned.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:valuable (insights?|perspective))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "cutting-edge",
    "c": "A1",
    "alt": "Say what is new.",
    "f": [
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:cutting[- ]edge|state[- ]of[- ]the[- ]art|game[- ]chang(er|ing))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "delve",
    "c": "A2",
    "alt": "Look at, examine.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:delv(e|es|ing|ed)( into)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "leverage",
    "c": "A2",
    "alt": "Use.",
    "f": [
     "presend"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:leverag(e|es|ing|ed))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "foster",
    "c": "A2",
    "alt": "Say what is done.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:foster(s|ing|ed)?|bolster(s|ing|ed)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "underscore",
    "c": "A2",
    "alt": "State the fact.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:underscor(e|es|ing|ed)|highlight(s|ing)|showcas(e|es|ing)|emphasi[sz]ing)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "enhance",
    "c": "A2",
    "alt": "Say what improves and by how much.",
    "f": [
     "wikipedia_signs",
     "presend"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:enhanc(e|es|ing|ed)|streamlin(e|es|ing|ed)|empower(s|ing|ed)?)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "align with",
    "c": "A2",
    "alt": "Meet, follow, match.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:align(s|ed|ing)? with)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "plays a crucial role",
    "c": "A2",
    "alt": "Say what it does.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:play(s|ed|ing)? an? (key|crucial|vital|pivotal|important|significant) role)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "navigate the complexities",
    "c": "A2",
    "alt": "Handle, address.",
    "f": [
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:navigat(e|es|ing) (the )?(complexit(y|ies)|challenges|landscape))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "evolving landscape",
    "c": "A2",
    "alt": "Name the thing.",
    "f": [
     "wikipedia_signs",
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(evolving|changing|competitive|business|regulatory|digital) landscape|tapestry|testament to)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "add value",
    "c": "A2",
    "alt": "Say what is delivered.",
    "f": [
     "presend"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:add(s|ing)? (significant |real )?value|unlock(s|ing)? (the |its |your )?(full )?potential)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "it's worth noting",
    "c": "A3",
    "alt": "Delete and start with the fact.",
    "f": [
     "stopslop",
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:it(’|')?s (worth|important to) (noting|note|mentioning|mention|remember(ing)?)|it is (worth|important to) (noting|note|mentioning|mention))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "it goes without saying",
    "c": "A3",
    "alt": "Delete.",
    "f": [
     "presend",
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:it goes without saying|needless to say|make no mistake)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "at its core",
    "c": "A3",
    "alt": "Delete.",
    "f": [
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:at its core|at the end of the day|when it comes to)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "not only... but also",
    "c": "A4",
    "alt": "State both with 'and', or only the second.",
    "f": [
     "pangram",
     "wikipedia_signs",
     "hastewire"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:not (only|just)(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))[^.\\n]{0,120}(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))but( also)?)(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "not only incident management but also change enablement"
   },
   {
    "e": "it's not X, it's Y",
    "c": "A4",
    "alt": "State Y.",
    "f": [
     "wikipedia_signs",
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(it|this|that)(’|')?s not (just |only |about )?[^.,;\\n]{1,60}[,;.] (it|this|that)(’|')?s)(?![\\p{L}\\p{N}_])",
    "b": "gui",
    "ej": "It's not a cost, it's an investment"
   },
   {
    "e": "Additionally,",
    "c": "A6",
    "alt": "Delete, or 'also'.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Additionally|Moreover|Furthermore),",
    "b": "gum"
   },
   {
    "e": "However,",
    "c": "A6",
    "alt": "'But', or a new sentence.",
    "f": [
     "ozona"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(However|Nevertheless|Nonetheless),",
    "b": "gum"
   },
   {
    "e": "Consequently,",
    "c": "A6",
    "alt": "'So', or delete.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?:^[ \\t]*|[.!?][ \\t]+)(Consequently|Therefore|Thus|Notably|Importantly),",
    "b": "gum"
   },
   {
    "e": "in today's fast-paced world",
    "c": "A7",
    "alt": "Start with a fact about the client.",
    "f": [
     "pangram",
     "presend",
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:in today(’|')?s [\\p{L}\\p{N}_\\- ]{0,40}(world|landscape|environment|age|era|market))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "in an era where",
    "c": "A7",
    "alt": "Start with a fact about the client.",
    "f": [
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:in an? (era|world|age) (where|of))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "I wanted to reach out",
    "c": "A7",
    "alt": "Say what you need.",
    "f": [
     "presend",
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:i (just )?wanted to (reach out|follow up|touch base|circle back)|i am writing to (provide|inform))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "in summary,",
    "c": "A8",
    "alt": "Stop when you are done.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "in (summary|conclusion|short),|to (summari[sz]e|sum up|conclude),",
    "b": "gui"
   },
   {
    "e": "a bright future",
    "c": "A8",
    "alt": "Delete.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(bright|promising) future|the (road|path) ahead|only the beginning)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "experts agree",
    "c": "A10",
    "alt": "Name the source or delete.",
    "f": [
     "wikipedia_signs",
     "humanizer"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(industry )?(experts|analysts|observers|studies|research) (agree|say|suggest|show|indicate|note))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "could potentially",
    "c": "A11",
    "alt": "Say what is known and what is not confirmed.",
    "f": [
     "humanizer"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(could|may|might|can) (potentially|possibly|arguably))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "great question",
    "c": "A14",
    "alt": "Delete and answer.",
    "f": [
     "pangram"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(great|excellent|good) (question|point))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "I'm excited to",
    "c": "A14",
    "alt": "Give the news.",
    "f": [
     "analystacademy"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:i(’|')?m (excited|thrilled|delighted) to|i am (excited|thrilled|delighted) to|i would be (delighted|more than happy) to)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "genuinely",
    "c": "A14",
    "alt": "Delete.",
    "f": [
     "zavus",
     "stopslop"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:genuinely|truly|incredibly)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "please don't hesitate to reach out",
    "c": "A15",
    "alt": "One closing line.",
    "f": [
     "presend",
     "zavus"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(please )?(do not|don(’|')?t) hesitate to (reach out|contact|ask|get in touch))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "looking forward to hearing from you",
    "c": "A15",
    "alt": "Say what you need and by when.",
    "f": [
     "presend",
     "zavus"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(i )?look(ing)? forward to (hearing|connecting|your))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "let me know if you have any questions",
    "c": "A15",
    "alt": "One closing line.",
    "f": [
     "zavus",
     "presend"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:let me know if you have any (questions|concerns)|should you (require|need|have) any)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "at your earliest convenience",
    "c": "A15",
    "alt": "Give the date.",
    "f": [
     "presend"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:at your earliest convenience|thank you for your (time|consideration))(?![\\p{L}\\p{N}_])",
    "b": "gui"
   },
   {
    "e": "I hope this helps",
    "c": "A15",
    "alt": "One closing line.",
    "f": [
     "wikipedia_signs"
    ],
    "p": "(?<![\\p{L}\\p{N}_])(?:(i )?hope (this|that) helps)(?![\\p{L}\\p{N}_])",
    "b": "gui"
   }
  ]
 }
};

// Verificador de la norma "Textos sin trazas de IA" de Ozona, en JavaScript.
// Es una traducción de herramientas/revisar_estilo.py: un test compara los dos
// resultados sobre el mismo corpus. Si se cambia una regla allí, se cambia aquí.
// Necesita la variable global LISTAS_OZONA (web/listas.js, generado).
// No usa importaciones ni la red: todo el análisis se hace en el equipo.
var RevisarEstilo = (function () {
  "use strict";

  var IDIOMAS = ["es", "pt", "en"];
  var UMBRAL_TIPOS = 3, UMBRAL_AVISOS = 4, UMBRAL_POR_MIL_DOCUMENTO = 8.0, PALABRAS_DOCUMENTO_LARGO = 300;

  var DESCRIPCION = {
    P1: "Raya o semirraya", P2: "Resto de la conversación con el asistente",
    P3: "Formato de chat en un correo", P4: "Título de apartado en un correo",
    P5: "Negrita para destacar en un documento", P6: "Emoji o símbolo decorativo",
    P7: "Mayúsculas de título a la inglesa", P8: "Apertura de plantilla en un correo",
    P9: "Comillas distintas de las rectas dobles",
    A1: "Adjetivo de catálogo", A2: "Verbo comodín", A3: "Frase que anuncia importancia",
    A4: "Paralelismo negativo", A5: "Enumeraciones de tres", A6: "Conector al inicio de frase",
    A7: "Apertura genérica", A8: "Cierre que resume o promete", A9: "Gerundios encadenados",
    A10: "Autoridad sin fuente", A11: "Cautelas apiladas", A13: "Calco del inglés",
    A14: "Entusiasmo o elogio vacío", A15: "Fórmulas de cierre encadenadas",
    V1: "Preferencia de portugués europeo"
  };
  var CODIGOS_MANUALES = ["A12", "A16"];

  var RAYAS = { "\u2014": "raya (U+2014)", "\u2013": "semirraya (U+2013)", "\u2015": "barra horizontal (U+2015)" };
  var COMILLAS = {
    "\u00ab": "comilla angular (U+00AB)", "\u00bb": "comilla angular (U+00BB)",
    "\u201c": "comilla tipográfica (U+201C)", "\u201d": "comilla tipográfica (U+201D)",
    "\u201e": "comilla baja (U+201E)", "\u201f": "comilla tipográfica (U+201F)",
    "\u2018": "comilla simple tipográfica (U+2018)", "\u2019": "comilla simple o apóstrofo tipográfico (U+2019)",
    "\u201a": "comilla simple baja (U+201A)", "\u2039": "comilla angular simple (U+2039)",
    "\u203a": "comilla angular simple (U+203A)"
  };

  // W equivale a \w de Python (letras, números y guion bajo en Unicode); L, a [^\W\d_].
  var W = "\\p{L}\\p{N}_", L = "[\\p{L}\\p{No}\\p{Nl}]";
  var LIMITE = "(?:(?<=[" + W + "])(?![" + W + "])|(?<![" + W + "])(?=[" + W + "]))";

  var RE_RAYA = /[\u2014\u2013\u2015]/gu;
  var RE_COMILLA = /[\u00ab\u00bb\u201c\u201d\u201e\u201f\u2018\u2019\u201a\u2039\u203a]/gu;
  var RE_COMILLA_SIMPLE = new RegExp("(?<![" + W + "])'[^'\\n]{1,60}'(?![" + W + "])", "gu");
  var EMOJI = "[\\u{1F000}-\\u{1FAFF}\\u2600-\\u27BF\\u2B00-\\u2BFF\\u20E3]|[\\u2190-\\u21FF\\u2500-\\u257F]";
  var RE_NEGRITA = "(\\*\\*|__)(?=[^\\s_*])(.+?)(?<=[^\\s_*])\\1";
  var RE_CURSIVA_ASTERISCO = "(?<![" + W + "*])\\*(?=[^\\s*])([^*\\n]+?)(?<=[^\\s*])\\*(?![" + W + "*])";
  var RE_ALMOHADILLA = "(?<![" + W + "&#/])#" + L + "[" + W + "]+";
  var RE_TITULO_MD = /^\s{0,3}#{1,6}\s+(.*)$/u;
  var RE_SEPARADOR = /^\s*([-*_])\s*(\1\s*){2,}$/u;
  var RE_SEPARADOR_TABLA = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/u;
  var RE_VINETA = /^\s*(?:[-*•·]|\p{Nd}+[.)])\s+(.*)$/u;
  var RE_ROTULO_NEGRITA = /^(\*\*|__)[^*_\n]{1,40}:?(\*\*|__):?\s/u;
  var RE_ROTULO_SIMPLE = new RegExp("^(" + L + "[^:\\p{Nd}\\n]{0,30}):\\s+\\S", "u");
  var RE_ROTULO_LINEA = /^\s*(?:\*\*|__)?([^:\n]{1,30}?)(?:\*\*|__)?:\s+\S/u;
  var RE_SALUDO = new RegExp("^\\s*(hola|estimad|buen[oa]s|querid|apreciad|distinguid|olá|car[oa]" + LIMITE +
    "|bom" + LIMITE + "|boa" + LIMITE + "|prezad|exm|dear" + LIMITE + "|hi" + LIMITE + "|hello|good" + LIMITE + ")", "iu");
  var RE_ASUNTO = /^\s*(asunto|assunto|subject)\s*:\s*(.+)$/iu;
  var PALABRA = L + "+(?:['’-]" + L + "+)*";
  var TRIADA = LIMITE + "(" + L + "+(?: " + L + "+)?), (" + L + "+(?: " + L + "+)?),? (?:y|e|o|u|ou|and|or) (" + L + "+)";
  var GERUNDIO = "(?:, | y | e )([a-záéíóúñ]{2,}(?:ando|ándo|iendo|iéndo|yendo|yéndo)(?:se|me|nos|os|lo|la|los|las|le|les){0,2})" + LIMITE;
  var NO_GERUNDIOS = ["cuando", "mando", "comando", "bando", "blando", "siendo"];

  var TECLAS = ["ctrl", "control", "alt", "altgr", "supr", "del", "delete", "mayús", "mayus", "shift", "intro", "enter",
    "esc", "escape", "tab", "inicio", "fin", "home", "end", "cmd", "win", "windows", "espacio", "space",
    "retroceso", "backspace", "insert", "ins", "repág", "avpág", "impr", "pant", "bloq", "fn", "opción", "option"];
  var FUNCIONALES = {
    es: ["de", "del", "la", "el", "los", "las", "en", "con", "para", "por", "y", "o", "a", "al", "un", "una",
      "sobre", "su", "sus", "e", "u"],
    pt: ["de", "do", "da", "dos", "das", "em", "no", "na", "nos", "nas", "com", "para", "por", "e", "ou", "a",
      "o", "os", "as", "um", "uma", "sobre", "ao"]
  };
  var NO_TRIADA = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo", "enero", "febrero", "marzo",
    "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
    "segunda", "terça", "quarta", "quinta", "sexta", "janeiro", "fevereiro", "março",
    "maio", "junho", "julho", "setembro", "outubro", "novembro", "dezembro",
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "january", "february",
    "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  var PISTAS_IDIOMA = {
    es: ["el", "los", "las", "una", "del", "con", "y", "su", "le", "es", "hola", "asunto", "estimado",
      "estimada", "saludo", "saludos", "gracias", "aquí", "muy", "en", "la", "lo", "al", "pero", "hay",
      "más", "también", "puedo", "tiene", "envío", "adjunto", "usted", "nuestro", "nuestra", "reunión"],
    pt: ["os", "uma", "da", "das", "não", "em", "seu", "sua", "é", "ao", "à", "olá", "assunto", "caro",
      "cumprimentos", "obrigado", "obrigada", "aqui", "muito", "bom", "boa", "na", "um", "são", "mais",
      "pelo", "pela", "tem", "foi", "até", "você", "anexo", "nosso", "nossa", "reunião", "com"],
    en: ["the", "and", "of", "to", "is", "for", "with", "that", "this", "you", "we", "are", "in", "hi",
      "hello", "dear", "subject", "regards", "thanks", "here", "please", "it", "i", "can", "on", "your",
      "have", "will", "be", "know", "let", "me"]
  };
  var LETRAS_IDIOMA = { es: "ñ¿¡", pt: "ãõçêâôà" };

  // ------------------------------------------------------------------ utilidades

  function re(fuente, banderas) { return new RegExp(fuente, banderas); }
  function todas(fuente, banderas, texto) { return Array.from(texto.matchAll(re(fuente, banderas))); }
  function en(lista, x) { return lista.indexOf(x) !== -1; }
  function cortar(s, n) { return Array.from(s).slice(0, n).join(""); }
  function minus(s) { return s.toLowerCase(); }
  function esMayuscula(s) { return s === s.toUpperCase() && s !== s.toLowerCase(); }
  function unirEspacios(s) { return s.split(/\s+/u).filter(function (x) { return x; }).join(" "); }
  function plural(n, uno, varios) { return n + " " + (n === 1 ? uno : varios); }
  function hex(c) { var h = c.codePointAt(0).toString(16).toUpperCase(); while (h.length < 4) h = "0" + h; return h; }
  function lineaDe(t, pos) { var n = 1; for (var i = 0; i < pos; i++) if (t.charCodeAt(i) === 10) n++; return n; }
  function contarPalabras(t) { return todas(PALABRA, "gu", t).length; }
  function palabrasDe(t) { return todas(PALABRA, "gu", t).map(function (m) { return m[0]; }); }

  function normalizar(texto) {
    return texto.replace(/^\ufeff+/u, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  }

  function enmascarar(texto) {
    function blanco(m) { return m.replace(/[^\n]/gu, " "); }
    texto = texto.replace(/^```[\s\S]*?^```[ \t]*$/gmu, blanco);
    texto = texto.replace(/`[^`\n]+`/gu, blanco);
    texto = texto.replace(/^[ \t]*>(?![ \t]*\p{Nd}).*$/gmu, blanco);
    return texto;
  }

  function detectarIdioma(texto, portugal) {
    var palabras = palabrasDe(texto).map(minus), puntos = {}, m = minus(texto);
    IDIOMAS.forEach(function (i) {
      puntos[i] = palabras.filter(function (p) { return en(PISTAS_IDIOMA[i], p); }).length;
    });
    Object.keys(LETRAS_IDIOMA).forEach(function (i) {
      Array.from(LETRAS_IDIOMA[i]).forEach(function (c) { puntos[i] += 2 * (m.split(c).length - 1); });
    });
    var orden = IDIOMAS.slice().sort(function (a, b) { return puntos[b] - puntos[a]; });
    var dudoso = puntos[orden[0]] === 0 || puntos[orden[0]] - puntos[orden[1]] < 2;
    if (portugal && (dudoso || orden[0] === "pt")) return ["pt", false];
    return [orden[0], dudoso];
  }

  function normalizarTitulo(linea) {
    var s = linea.replace(re(EMOJI, "gu"), "").replace(/\uFE0F/g, "");
    s = s.replace(/^\s*(?:#{1,6}\s+|\p{Nd}+[.)]\s+)/u, "");
    s = s.replace(/[*_`]/g, "").trim();
    s = s.replace(/[:.]+$/u, "").trim();
    return minus(s);
  }

  function esTituloIngles(titulo, idioma) {
    var palabras = palabrasDe(titulo);
    if (palabras.length < 3) return false;
    var resto = palabras.slice(1);
    if (resto.some(function (p) { return esMayuscula(Array.from(p)[0]) && !esMayuscula(p) && en(FUNCIONALES[idioma], minus(p)); })) return true;
    var largas = resto.filter(function (p) { return Array.from(p).length > 3 && !esMayuscula(p); });
    return largas.length >= 4 && largas.every(function (p) { return esMayuscula(Array.from(p)[0]); });
  }

  function esComandoOTecla(texto) {
    var t = texto.trim();
    var partes = t.split("+").map(function (p) { return p.trim(); });
    if (partes.length > 1) {
      return partes.every(function (p) { return en(TECLAS, minus(p)) || /^(?:[A-Za-z0-9]|F\p{Nd}{1,2})$/u.test(p); });
    }
    if (en(TECLAS, minus(t)) || /^F\p{Nd}{1,2}$/u.test(t)) return true;
    var palabras = t.split(/\s+/u).filter(function (x) { return x; });
    return palabras.length >= 1 && palabras.length <= 3 && esMayuscula(Array.from(t)[0]) && !en(Array.from(".,;:!?"), t.slice(-1));
  }

  function quitarSolapes(incidencias) {
    var orden = incidencias.map(function (x, n) { return [x, n]; }).sort(function (a, b) {
      return ((b[0].fin - b[0].ini) - (a[0].fin - a[0].ini)) || (a[0].ini - b[0].ini) || (a[1] - b[1]);
    }).map(function (x) { return x[0]; });
    var conservadas = [];
    orden.forEach(function (i) {
      if (!conservadas.some(function (c) { return i.ini < c.fin && c.ini < i.fin; })) conservadas.push(i);
    });
    return conservadas;
  }

  function rotuloDeVineta(linea) {
    var v = RE_VINETA.exec(linea);
    if (!v) return null;
    var r = RE_ROTULO_SIMPLE.exec(v[1]);
    if (r) {
      var palabras = r[1].split(/\s+/u).filter(function (x) { return x; });
      if (palabras.length <= 3 && !en(NO_TRIADA, minus(palabras[0]))) return r[1];
    }
    return null;
  }

  var cacheListas = {};
  function cargarLista(idioma) {
    if (!cacheListas[idioma]) {
      var d = LISTAS_OZONA[idioma];
      cacheListas[idioma] = {
        entradas: d.entradas.map(function (e) { return { e: e.e, c: e.c, alt: e.alt, f: e.f, ej: e.ej, re: re(e.p, e.b) }; }),
        titulos: d.titulos.map(normalizarTitulo)
      };
    }
    return cacheListas[idioma];
  }

  function nivelDe(codigo) {
    return codigo.charAt(0) === "P" ? "prohibicion" : (codigo.charAt(0) === "V" ? "variedad" : "aviso");
  }

  // ------------------------------------------------------------------ revisión

  // opciones: { tipo: "correo"|"documento", idioma: "auto"|"es"|"pt"|"en", portugal: bool, solo: [códigos] }
  function revisar(texto, opciones) {
    opciones = opciones || {};
    var tipo = opciones.tipo || "correo", idioma = opciones.idioma || "auto";
    var portugal = !!opciones.portugal, solo = opciones.solo && opciones.solo.length ? opciones.solo : null;
    if (tipo !== "correo" && tipo !== "documento") throw new Error("tipo desconocido: " + tipo);
    if (idioma !== "auto" && !en(IDIOMAS, idioma)) throw new Error("idioma desconocido: " + idioma);
    if (solo) {
      var desconocidos = solo.filter(function (c) { return !DESCRIPCION[c]; }).sort();
      if (desconocidos.length) {
        var manuales = desconocidos.filter(function (c) { return en(CODIGOS_MANUALES, c); });
        throw new Error("códigos desconocidos en --solo: " + desconocidos.join(", ") +
          (manuales.length ? " (" + manuales.join(", ") + " son comprobaciones manuales)" : ""));
      }
    }

    var t = enmascarar(normalizar(texto)), dudoso = false;
    if (idioma === "auto") { var d = detectarIdioma(t, portugal); idioma = d[0]; dudoso = d[1]; }
    var lista = cargarLista(idioma), lineas = t.split("\n"), inc = [];
    function anotar(codigo, linea, txt, alternativa, fuentes, ini, fin) {
      inc.push({ codigo: codigo, linea: linea, texto: txt, alternativa: alternativa || "", fuentes: fuentes || [],
        ini: ini === undefined ? -1 : ini, fin: fin === undefined ? -1 : fin });
    }

    Array.from(t.matchAll(RE_RAYA)).forEach(function (m) {
      anotar("P1", lineaDe(t, m.index), RAYAS[m[0]], "Coma, punto, dos puntos o paréntesis; guion en intervalos.");
    });
    Array.from(t.matchAll(RE_COMILLA)).forEach(function (m) {
      anotar("P9", lineaDe(t, m.index), COMILLAS[m[0]], 'Comillas rectas dobles ("). El apóstrofo se escribe recto.');
    });
    Array.from(t.matchAll(RE_COMILLA_SIMPLE)).forEach(function (m) {
      anotar("P9", lineaDe(t, m.index), cortar(m[0], 60), 'Comillas rectas dobles (").');
    });
    todas(EMOJI, "gu", t).forEach(function (m) {
      anotar("P6", lineaDe(t, m.index), m[0] + " (U+" + hex(m[0]) + ")", "Texto. Para rutas de menú, el signo >.");
    });

    var nRotulos = lineas.filter(function (l) { return rotuloDeVineta(l); }).length;
    var enLista = false;
    lineas.forEach(function (linea, idx) {
      var n = idx + 1;
      if (!linea.trim()) { enLista = false; return; }
      var tituloMd = RE_TITULO_MD.exec(linea), asunto = RE_ASUNTO.exec(linea), separador = RE_SEPARADOR.test(linea);

      if (idioma === "es" || idioma === "pt") {
        var candidato = tituloMd ? tituloMd[1] : (asunto ? asunto[2] : null);
        if (candidato && esTituloIngles(candidato, idioma)) {
          anotar("P7", n, candidato.trim(), "Mayúscula solo en la primera palabra y en los nombres propios.");
        }
      }

      if (tipo === "correo") {
        if (tituloMd) anotar("P3", n, linea.trim(), "Quitar el título; escribir en párrafos.");
        if (separador) anotar("P3", n, linea.trim(), "Quitar el separador.");
        var v = RE_VINETA.exec(linea), rotulo = rotuloDeVineta(linea);
        if (v && RE_ROTULO_NEGRITA.test(v[1])) {
          anotar("P3", n, cortar(linea.trim(), 60), "Lista simple sin rótulo, o un párrafo.");
        } else if (rotulo && (nRotulos >= 3 || en(lista.titulos, normalizarTitulo(rotulo)))) {
          anotar("P3", n, cortar(linea.trim(), 60), "Lista simple sin rótulo, o un párrafo.");
        }
        todas(RE_NEGRITA, "gu", linea).forEach(function (m) { anotar("P3", n, cortar(m[0], 60), "Quitar la negrita."); });
        if (!separador) {
          var sinNegrita = linea.replace(re(RE_NEGRITA, "gu"), function (m) { return m.replace(/[\s\S]/gu, " "); });
          todas(RE_CURSIVA_ASTERISCO, "gu", sinNegrita).forEach(function (m) {
            anotar("P3", n, cortar(m[0], 60), "Quitar los asteriscos.");
          });
        }
        if (!tituloMd) {
          todas(RE_ALMOHADILLA, "gu", linea).forEach(function (m) { anotar("P3", n, cortar(m[0], 60), "Quitar la almohadilla."); });
        }
        if (!asunto && !enLista) {
          var enLinea = v ? null : RE_ROTULO_LINEA.exec(linea);
          if (en(lista.titulos, normalizarTitulo(linea)) || (enLinea && en(lista.titulos, normalizarTitulo(enLinea[1])))) {
            anotar("P4", n, cortar(linea.trim(), 60), "Empezar por el motivo y seguir en párrafos.");
          }
        }
      } else {
        var cabecera = /^\s*\|/u.test(linea) && n < lineas.length && RE_SEPARADOR_TABLA.test(lineas[n]);
        if (!tituloMd && !cabecera) {
          todas(RE_NEGRITA, "gu", linea).forEach(function (m) {
            var esRotulo = linea.charAt(m.index + m[0].length) === ":";
            if (esRotulo || !esComandoOTecla(m[2])) {
              anotar("P5", n, cortar(m[0], 60), "Quitar la negrita; ordenar la frase para que destaque sola.");
            }
          });
        }
      }
      if (/:\s*$/u.test(linea) && !RE_SALUDO.test(linea) && !en(lista.titulos, normalizarTitulo(linea))) enLista = true;
    });

    var deLista = [];
    lista.entradas.forEach(function (e) {
      if (e.c === "V1" && !portugal) return;
      if ((e.c === "P8" || e.c === "A15") && tipo !== "correo") return;
      e.re.lastIndex = 0;
      Array.from(t.matchAll(e.re)).forEach(function (m) {
        var crudo = m[0], limpio = crudo.replace(/^[ \t\n.!?]+/u, "");
        var ini = m.index + (crudo.length - limpio.length);
        deLista.push({ codigo: e.c, linea: lineaDe(t, ini), texto: cortar(unirEspacios(limpio), 70),
          alternativa: e.alt || "", fuentes: (e.f || []).slice(), ini: ini, fin: m.index + crudo.length });
      });
    });
    deLista = quitarSolapes(deLista);
    var cierres = {};
    deLista.forEach(function (i) { if (i.codigo === "A15") cierres[minus(i.texto)] = true; });
    if (Object.keys(cierres).length < 2) deLista = deLista.filter(function (i) { return i.codigo !== "A15"; });
    if (deLista.filter(function (i) { return i.codigo === "A6"; }).length < 2) {
      deLista = deLista.filter(function (i) { return i.codigo !== "A6"; });
    }
    inc = inc.concat(deLista);

    var palabras = contarPalabras(t);

    if (tipo === "correo") {
      var triadas = todas(TRIADA, "gu", t).filter(function (m) {
        var el = [m[1].split(" ").pop(), m[2].split(" ").pop(), m[3]];
        if (el.some(function (x) { return en(NO_TRIADA, minus(x)); })) return false;
        return !(esMayuscula(Array.from(el[1])[0]) || esMayuscula(Array.from(el[2])[0]));
      });
      if (triadas.length >= 2) {
        triadas.forEach(function (m) {
          anotar("A5", lineaDe(t, m.index), cortar(unirEspacios(m[0]), 70), "Dejar el elemento que importa o dar un ejemplo.");
        });
      }
    }

    if (idioma === "es") {
      Array.from(t.matchAll(/[^.!?\n]+/gu)).forEach(function (m) {
        var ger = todas(GERUNDIO, "gu", m[0]).map(function (g) { return g[1]; })
          .filter(function (g) { return !en(NO_GERUNDIOS, minus(g)); });
        if (ger.length >= 2) {
          var sangria = m[0].length - m[0].replace(/^\s+/u, "").length;
          anotar("A9", lineaDe(t, m.index + sangria), cortar(ger.join(", "), 70), "Verbo conjugado y frases separadas.");
        }
      });
    }

    if (tipo === "correo") {
      var primera = t.indexOf("!"), cuantas = t.split("!").length - 1;
      if (cuantas >= 2) anotar("A14", lineaDe(t, primera), cuantas + " signos de exclamación", "Dejar uno como máximo.");
    }

    if (solo) inc = inc.filter(function (i) { return en(solo, i.codigo); });
    inc = inc.map(function (x, n) { return [x, n]; }).sort(function (a, b) {
      return (a[0].linea - b[0].linea) || (a[0].codigo < b[0].codigo ? -1 : a[0].codigo > b[0].codigo ? 1 : 0) ||
        (a[0].ini - b[0].ini) || (a[1] - b[1]);
    }).map(function (x) { return x[0]; });

    var avisos = inc.filter(function (i) { return nivelDe(i.codigo) === "aviso"; });
    var nP = inc.filter(function (i) { return nivelDe(i.codigo) === "prohibicion"; }).length;
    var nV = inc.filter(function (i) { return nivelDe(i.codigo) === "variedad"; }).length;
    var tipos = {};
    avisos.forEach(function (i) { tipos[i.codigo] = true; });
    var nTipos = Object.keys(tipos).length, veredicto = "limpio", motivo = "";
    if (nP) {
      veredicto = "revisar"; motivo = plural(nP, "prohibición", "prohibiciones");
    } else if (nTipos >= UMBRAL_TIPOS && avisos.length >= UMBRAL_AVISOS) {
      if (tipo === "correo" || palabras < PALABRAS_DOCUMENTO_LARGO) {
        veredicto = "revisar"; motivo = avisos.length + " avisos de " + nTipos + " tipos distintos";
      } else {
        var porMil = avisos.length * 1000 / palabras;
        if (porMil > UMBRAL_POR_MIL_DOCUMENTO) {
          veredicto = "revisar";
          motivo = porMil.toFixed(1) + " avisos por 1.000 palabras, de " + nTipos + " tipos distintos";
        }
      }
    }
    if (veredicto === "limpio" && (avisos.length || nV)) veredicto = "avisos";
    if (palabras === 0 && !inc.length) motivo = "sin texto que revisar";

    return {
      tipo: tipo, idioma: idioma, idioma_dudoso: dudoso, palabras: palabras, veredicto: veredicto, motivo: motivo,
      incidencias: inc.map(function (i) {
        return { codigo: i.codigo, nivel: nivelDe(i.codigo), descripcion: DESCRIPCION[i.codigo] || "",
          linea: i.linea, texto: i.texto, alternativa: i.alternativa, fuentes: i.fuentes };
      })
    };
  }

  // Resumen breve de un resultado, para el aviso al enviar (Outlook admite 500 caracteres como máximo).
  function resumen(res, maximo) {
    maximo = maximo || 480;
    var nP = res.incidencias.filter(function (i) { return i.nivel === "prohibicion"; }).length;
    var nA = res.incidencias.filter(function (i) { return i.nivel === "aviso"; }).length;
    var cab = "Normas de estilo: " + plural(nP, "prohibición", "prohibiciones") + " y " + plural(nA, "aviso", "avisos") + ".";
    var vistos = {}, partes = [];
    res.incidencias.forEach(function (i) {
      if (i.nivel === "variedad" || (nP && i.nivel !== "prohibicion")) return;
      if (!vistos[i.codigo]) { vistos[i.codigo] = { n: 0, texto: i.texto }; partes.push(i.codigo); }
      vistos[i.codigo].n++;
    });
    var out = cab;
    for (var k = 0; k < partes.length; k++) {
      var c = partes[k], v = vistos[c];
      var item = " " + c + " " + DESCRIPCION[c] + (v.n > 1 ? " (" + v.n + ")" : "") + ': "' + cortar(v.texto, 40) + '".';
      if (Array.from(out + item).length > maximo - 40) { out += " Y más: abra el panel Normas de estilo."; break; }
      out += item;
    }
    return cortar(out, maximo);
  }

  // Quita de una respuesta o un reenvío el hilo citado, que Outlook añade debajo sin el signo >.
  // Corta en la primera línea que parece el encabezado del mensaje anterior.
  var CORTES = [
    /^\s*_{10,}\s*$/u,                                                   // separador de Outlook
    /^\s*-{2,}\s*(mensaje original|original message|mensagem original)\s*-{2,}\s*$/iu,
    /^\s*(de|from|von)\s*:\s.+$/iu,                                     // De: ... seguido de Enviado:/Sent:
    /^\s*el .{5,80} escribió:\s*$/iu,
    /^\s*on .{5,80} wrote:\s*$/iu,
    /^\s*(em|a) .{5,80} escreveu:\s*$/iu
  ];
  var RE_CABECERA_SIGUIENTE = /^\s*(enviado|sent|fecha|date|enviada|para|to)\s*(el)?\s*:/iu;
  function textoNuevo(texto) {
    var lineas = normalizar(texto).split("\n");
    for (var i = 0; i < lineas.length; i++) {
      for (var k = 0; k < CORTES.length; k++) {
        if (!CORTES[k].test(lineas[i])) continue;
        if (k === 2) {   // "De:" solo corta si en las tres líneas siguientes hay otra cabecera
          var sigue = lineas.slice(i + 1, i + 4).some(function (l) { return RE_CABECERA_SIGUIENTE.test(l); });
          if (!sigue) continue;
        }
        return lineas.slice(0, i).join("\n").replace(/\s+$/u, "");
      }
    }
    return lineas.join("\n");
  }

  // Puntuación orientativa de 0 a 100: resta 10 por prohibición y 3 por aviso. No está calibrada
  // y la norma no la define: sirve para ordenar de un vistazo, no para valorar a nadie.
  function puntuacion(res) {
    var nP = res.incidencias.filter(function (i) { return i.nivel === "prohibicion"; }).length;
    var nA = res.incidencias.filter(function (i) { return i.nivel === "aviso"; }).length;
    return Math.max(0, 100 - 10 * nP - 3 * nA);
  }

  return { revisar: revisar, resumen: resumen, textoNuevo: textoNuevo, puntuacion: puntuacion,
    DESCRIPCION: DESCRIPCION, IDIOMAS: IDIOMAS };
})();
if (typeof module !== "undefined" && module.exports) { module.exports = RevisarEstilo; }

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
