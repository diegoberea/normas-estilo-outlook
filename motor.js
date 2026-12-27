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
