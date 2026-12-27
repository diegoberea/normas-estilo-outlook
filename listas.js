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
