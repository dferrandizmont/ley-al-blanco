# Propuesta de textos para `web/content/es.json`

No se ha editado `es.json`. Esto es lo que habría que añadir cuando el generador (`web/templates/index.html.j2`) absorba la portada nueva. Tono: tuteo, frases cortas y directas, sin signos de exclamación, igual que `qa.caption` («Así se estudia en la app: respondes y consultas la explicación y su artículo.»).

## 1. Botones del hero

| Texto del prototipo | Texto propuesto | Clave |
|---|---|---|
| «Descargar» (antes) | «Descargar gratis» | **ya existe**: `cta` (`"Descargar gratis"`). No hace falta clave nueva; el prototipo ya la usa. «Gratis» responde a la duda del que llega y es el texto que ya sale en la web actual. |
| «Prueba una pregunta» | «Prueba una pregunta» (se mantiene) | `demo_cta`: nueva. Verbo de acción, en la misma persona que «Descargar gratis», y dice qué pasa al pulsar. |

Ambos botones llevan `href` a un ancla (`#download`, `#demo`): en el generador, que las anclas salgan de las mismas claves de sección que ya usa el menú.

## 2. Demo de práctica (sección `#demo`)

| Texto del prototipo | Cambio | Clave |
|---|---|---|
| `aria-label` de la región: «Prueba una pregunta» (repetía el botón y no describía el contenido) | «Tres preguntas reales de práctica» | `demo.label` |
| `.demo-cap`: «Tres preguntas reales del cuestionario, con su explicación y el artículo de la norma, tal como salen en la app.» (una sola frase larga con dos subordinadas, sin la fuente) | «Tres preguntas reales del cuestionario público (edición {edition}, consultado el {date}). Respondes y ves la explicación y su artículo, igual que en la app.» (cita edición y fecha de consulta, como pide `CLAUDE.md`; verbo en presente como `qa.caption`) | `demo.caption`, con `demo.edition` y `demo.retrieved` |

El prototipo ya usa los textos nuevos de esta tabla.

## 3. Textos de interfaz de la demo

Salen tal cual de `app/lib/l10n/app_es.arb` (la demo reproduce la pantalla de práctica de la app). Si la web los toma de `es.json`, conviene copiarlos con el mismo texto para que no se desvíen; la clave del ARB va entre paréntesis.

## 4. JSON a añadir

En la raíz de `es.json` (junto a `cta` y `qa`):

```json
"demo_cta": "Prueba una pregunta",
"demo": {
  "label": "Tres preguntas reales de práctica",
  "caption": "Tres preguntas reales del cuestionario público (edición {edition}, consultado el {date}). Respondes y ves la explicación y su artículo, igual que en la app.",
  "edition": "GC-2020-11",
  "retrieved": "2026-10-18",
  "mode": "Repaso del día",
  "close": "Cerrar",
  "progress": "Pregunta {current} de {total}",
  "ratio": "{a} / {b}",
  "option": "Opción {letter}: {text}",
  "option_correct": "Correcta",
  "option_incorrect": "Incorrecta",
  "verdict_correct": "Correcto",
  "verdict_incorrect": "Incorrecto",
  "correct_answer": "Respuesta correcta",
  "answer_line": "{letter}. {text}",
  "explanation": "Explicación",
  "source": "Fuente: {article}",
  "report": "¿Ves un error? Avísanos",
  "report_subject": "Error en la pregunta {id} · Ley al Blanco (web, edición {edition})",
  "report_body": "Pregunta: {id}\nEdición: {edition}\nTema: {tema}\nEnunciado: {stem}\nRespuesta oficial: {letter}\nExplicación actual: {explanation}\nArtículo: {article}\nOrigen: demo de la web de Ley al Blanco\n\nCuéntanos qué está mal:\n",
  "next": "Siguiente",
  "finish": "Terminar",
  "summary_title": "Sesión terminada",
  "summary_score": "Aciertos",
  "summary_correct_one": "1 acierto de {total}",
  "summary_correct_other": "{correct} aciertos de {total}",
  "again": "Repasar otra vez",
  "questions": ["t1-001", "t4-004", "t3-016"]
}
```

Claves del ARB que corresponden: `practiceDailyTitle` (mode), `close`, `progressSemantics`, `ratio`, `optionSemantics`, `optionCorrect`, `optionIncorrect`, `explanationCorrect`, `explanationIncorrect`, `explanationCorrectAnswer`, `explanationAnswerLine`, `explanationHeading`, `articleChipSemantics`, `explanationReport`, `explanationReportMailSubject`, `next`, `practiceFinish`, `practiceSummaryTitle`, `practiceSummaryScore`, `correctOfSemantics` (singular y plural tal cual: «1 acierto de 3», «2 aciertos de 3»), `figuresCardsAgain` (`again`).

`demo.questions` solo lista los ids: el generador debe leer enunciado, opciones, respuesta, explicación (`explanation.es`) y artículo de `app/assets/content/armas/GC-2020-11/questions.json` en la generación, **sin copiarlos a `es.json`**, para que el cuestionario oficial siga teniendo una sola fuente (regla del proyecto: no se altera ni se duplica el banco). El prototipo los lleva embebidos en el JS porque es HTML plano; coinciden carácter a carácter con el JSON (comprobado con un script).

## 5. Decisión de fondo que conviene confirmar

La demo mezcla preguntas de tres temas, así que reproduce el modo «Repaso del día» de la app (etiqueta «REPASO DEL DÍA» y contador «1 / 3»). La práctica por temas de la app pondría «TEMA 1 · ...» y «1 de 3 pendientes», pero solo con preguntas de un tema. Si se prefiere enseñar el tema de cada pregunta, habría que usar tres preguntas del mismo tema y cambiar a `progressPendingCount`.

## 6. Dos adaptaciones respecto a la app

- **Botón del resumen:** la app pone «Volver al inicio» (`backToHome`) y sale de la pantalla. En la web el botón reinicia la demo, y no existe «Volver a practicar» en el ARB, así que se usa «Repasar otra vez» (`figuresCardsAgain`), que sí existe y dice lo que hace.
- **Correo de «¿Ves un error?»:** el cuerpo y el asunto parten de `explanationReportMailBody` / `explanationReportMailSubject`, pero sin la versión de la app ni el sistema (la web no los conoce ni debe leerlos), con el identificador y la edición de la pregunta y la línea «Origen: demo de la web de Ley al Blanco».

## 7. Textos de la crítica

Ronda de la crítica por secciones (S1 a S10). Todo lo de abajo ya está en el prototipo; para `es.json` hay que decidir, sobre todo, lo marcado con «revisar». Tono: tuteo, frases cortas, sin promesas. Lo que afirman los textos nuevos se ha comprobado en el repo (fuente entre paréntesis).

### Cabecera y hero

| Sitio | Antes | Después | Notas |
|---|---|---|---|
| Menú | Funciones · Capturas · **Descargas** · Privacidad · Soporte | Funciones · Capturas · Privacidad · Soporte + botón «Descargar» (naranja, a `#download`) | S1.2. En móvil el menú se oculta y queda una sola fila: marca, «Descargar» (solo icono por debajo de 420 px, con nombre accesible) y tema. |
| Intro del hero | «Prepara el examen teórico de las licencias de armas D y E y de la autorización especial para menores (AEM) en España: las 423 preguntas del cuestionario, con explicaciones, teoría y simulacros para estudiar a tu ritmo.» (41 palabras) | «Prepara el examen teórico de las licencias de armas D y E y de la autorización especial para menores (AEM) en España: 423 preguntas, explicaciones, teoría y simulacros.» (28 palabras) | S2.4. |
| Datos del hero | Gratis · Sin anuncios · Sin cuenta · Funciona sin conexión · Código abierto | Gratis · Sin cuenta · Funciona sin conexión | S2.3. «Sin anuncios» queda en Privacidad y «Código abierto» en el pie (enlace «Código»). |
| Aviso del hero | «App independiente y no oficial: no está creada, revisada ni respaldada por ningún organismo público.» | «App independiente y no oficial, sin el respaldo de ningún organismo público.» | S2.4. El texto completo sigue en el pie (S9.2). |
| Leyenda del anillo | «Simulacros de 20 preguntas, como en el examen: apto con 16 aciertos.» | «Simulacros de 20 preguntas: apto con 16 aciertos.» | S2.2, una línea en escritorio. |

### Cifras

| Antes | Después |
|---|---|
| 6 celdas: Preguntas 423 · Temas 7 · Simulacro 20 preguntas · Apto 16 aciertos · Precio 0 € · Conexión «No hace falta» | 4 celdas numéricas: 423 «Preguntas» · 7 «Temas» · 20 «Preguntas por simulacro» · 16 «Aciertos para el apto» (S3.2) |

### Funciones y demo

| Sitio | Antes | Después |
|---|---|---|
| Frase bajo «Funciones» | (ninguna) | «Practica por temas, haz simulacros y repasa lo que fallas.» (S10.1) |
| Título de la demo | (ninguno; solo `aria-label`) | «Prueba una pregunta» (S4.4) |
| Nota de la demo | «Tres preguntas reales del cuestionario público (edición GC-2020-11, consultado el 2026-10-18). Respondes y ves la explicación y su artículo, igual que en la app.» | «Tres preguntas reales del cuestionario público. Edición GC-2020-11, consultada el 2026-10-18.» Revisar: la fecha sigue en ISO 8601 por la regla del proyecto; si prefieres «18 de octubre de 2026», es un cambio de regla. |
| Función 1 | «**Práctica por temas:** los siete temas del programa, cada pregunta con su explicación y el artículo de la norma cuando lo hay.» | «**Práctica por temas** / Los siete temas del programa, con la explicación de cada pregunta y el artículo de la norma cuando lo hay.» |
| Función 2 | «**Simulacros ilimitados de 20 preguntas, como en el examen:** apto con 16 aciertos, con historial y revisión de cada respuesta.» | «**Simulacros ilimitados** / De 20 preguntas, como en el examen: apto con 16 aciertos. Con historial y revisión de cada respuesta.» |
| Función 3 | «Repaso de fallos con repetición espaciada, pregunta del día y racha de estudio.» | «**Repaso de fallos** / Repetición espaciada para lo que fallas, pregunta del día y racha de estudio.» |
| Función 4 | «Teoría de los siete temas, la prueba práctica y la AEM, con glosario y buscador.» y «**Cifras y plazos:** tarjetas para las edades, plazos e importes que más se preguntan.» (dos funciones) | «**Teoría y cifras** / Teoría de los siete temas, la prueba práctica y la AEM, con glosario y buscador. Tarjetas para repasar edades, plazos e importes.» (una; sin «que más se preguntan», que no consta en `es.json`) |
| Función 5 | «**Tu progreso en el móvil:** expórtalo a un archivo e impórtalo en otro dispositivo cuando quieras.» y «Modo claro y oscuro, letra grande y respuestas marcadas siempre con icono además de color.» (dos funciones) | «**Tu progreso es tuyo** / Se guarda en tu móvil y puedes exportarlo a un archivo para importarlo en otro. Con modo claro y oscuro y letra grande.» (S4.3: de siete a cinco) |

### Capturas

| Antes | Después |
|---|---|
| (sin frase) | «Pantallas reales de la app, en tema claro y oscuro.» |
| (sin contador) | Contador «1–4 de 9» (en oscuro, «de 8»), oculto en móvil. Sustituye a la barra de scroll nativa (S5.1). |

### Descargas

| Antes | Después |
|---|---|
| Botón naranja «APK en GitHub» + «Disponible»; texto «Prueba de Google Play: primero únete al grupo de testers con tu cuenta de Google, después acepta la prueba e instala la app desde Google Play.»; enlace «Únete al grupo de testers»; insignia «Google Play · Prueba cerrada» a `play.google.com/apps/testing/...`; etiqueta «Prueba cerrada» | Insignia «Disponible en Google Play» a `https://play.google.com/store/apps/details?id=es.leyalblanco.app` (la de `web/site.toml`, `state = "available"`; la URL responde 200 y el README ya dice «Disponible en Google Play»). Sin grupo, sin prueba, sin estados. (S6.1) |
| (sin frase) | «Elige tu tienda.» |
| iOS: insignia + «Disponible» | iOS: insignia + «iPhone con iOS 15 o posterior» (`IPHONEOS_DEPLOYMENT_TARGET = 15.0`; mismo dato que el FAQ actual). Android: «Android 7 o posterior» (`docs/plan-pruebas-lanzamiento.md`: `minSdk` 24 con Flutter 3.47.7; revisar, está sin probar por debajo de Android 8). (S6.3) |
| APK como botón primario | «¿Prefieres el APK? [Descárgalo desde GitHub]» como enlace de texto bajo la tarjeta (S6.2, S6.4) |

### Privacidad

| Antes | Después |
|---|---|
| (sin frase) | «La app no envía tus datos a ningún servidor.» (revisión de Astra, 25-nov-2026: «Tus datos no salen de tu móvil» prometía más que la política, que admite que las copias de seguridad del sistema incluyan el progreso; `docs/legal/politica-privacidad.md`: «No hay sincronización ni copia en ningún servidor nuestro»). **Cambio de texto pendiente de la revisión humana del dueño.** |
| «Tu progreso se queda en tu móvil: no hay cuenta, ni servidor, ni sincronización.» | «**Todo en tu móvil** / Tu progreso se guarda en el dispositivo: no hay cuenta, ni servidor, ni sincronización.» |
| «La app no pide permisos y no usa analítica ni anuncios. Si valoras la app, la reseña la recibe y la publica la tienda.» | «**Sin permisos ni analítica** / La app no pide permisos y no usa analítica ni anuncios.» La matización de la valoración de tienda queda en la política (`in_app_review`, única excepción). Revisar si el dueño quiere mantenerla visible. |
| «Los enlaces, el correo de soporte y la exportación del progreso solo se abren cuando tú lo pides.» | «**Tú decides los enlaces** / Los enlaces, el correo de soporte y la exportación del progreso solo se abren cuando tú lo pides.» (sin cambio en el cuerpo) |
| Enlace «Política de privacidad completa» | Botón «Leer la política de privacidad» |

### Soporte

| Antes | Después |
|---|---|
| (sin frase) | «Si no encuentras tu duda, escríbeme.» y el botón es la propia dirección, `leyalblanco@mainshai.com` (sin «Correo» ni «Escríbeme» aparte; S8.2) |
| 7 preguntas: ¿Cuánto cuesta? · ¿Cómo entro en la prueba de Google Play? · ¿Puedo pasar de Google Play al APK de GitHub, o al revés? · ¿De dónde salen las preguntas? · ¿Es una app oficial? · ¿Funciona sin conexión? · ¿Y en iPhone? | 5 preguntas nuevas (abajo). Se quitan las que repiten el hero («cuesta», «oficial», «sin conexión») o la prueba de Play (S8.1). |

Preguntas nuevas:

1. **¿Dónde la instalo?** «En Google Play para Android y en la App Store para iPhone con iOS 15 o posterior. En Android también puedes instalar el APK de GitHub.»
2. **¿Google Play o APK de GitHub?** «Las dos llevan la misma firma: una se instala encima de la otra sin perder tu progreso. La de Google Play se actualiza sola; el APK, no. Si tienes una versión de Google Play anterior a la 0.9.5, exporta antes tu progreso (Ajustes, Tus datos).» (README §APK y `web/content/es.json`. «El APK no se actualiza solo»: la app no tiene servidor ni actualizador propio; revisar.)
3. **¿De dónde salen las preguntas?** «Del cuestionario público de la Guardia Civil (edición GC-2020-11): sus 423 preguntas, con enunciados, opciones y respuestas tal cual. Las explicaciones son de redacción propia y, si la norma vigente ha cambiado, la pregunta lleva un aviso.» (igual que antes, con la edición)
4. **¿Cómo paso mi progreso a otro móvil?** «En Ajustes, «Exportar progreso» guarda tus respuestas, fallos, simulacros y tu racha en un archivo; tú eliges dónde. En el otro móvil, «Importar progreso» lo recupera y reemplaza el que tenga.» (`settingsExportTitle`, `settingsExportSubtitle`, `settingsImportTitle`, `settingsImportSubtitle` del ARB)
5. **¿Qué hago si veo un error en una pregunta?** «Debajo de la explicación, pulsa «¿Ves un error? Avísanos». Se abre tu correo con la pregunta ya indicada y tú decides si lo envías.» (`explanationReport`; `docs/privacy.md`: abre el correo del usuario, que puede revisarlo y enviarlo)

### Cierre y pie

| Antes | Después |
|---|---|
| (sin cierre) | Banda final: «Descargar gratis» / «Para Android y iPhone.» con las dos insignias (S8.3) |
| Pie: «Código» + «Licencia MIT · Contenido CC BY-SA 4.0» suelto, «Invítame a un café», correo, «Sin cookies ni analítica» | Dos columnas. «App»: Descargas, Política de privacidad, Soporte. «Proyecto»: Código (con la licencia debajo), Invítame a un café. Sin el correo (ya está en Soporte). |
| Aviso aparte con filete corto | Filete a ancho completo: «App independiente y no oficial: no está creada, revisada ni respaldada por ningún organismo público. Sin cookies ni analítica.» Con esto, el aviso sale solo en el hero y en el pie (S9.2). |
