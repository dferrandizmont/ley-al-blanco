# Novedades

Lo que cambia en cada versión de Ley al Blanco, de la más nueva a la más antigua. La sección «Sin publicar» se va
llenando con cada cambio y se convierte en la siguiente versión el día que sale.

Numeración: el último número sube con los arreglos (0.9.1 → 0.9.2), el del medio con las funciones nuevas (→ 0.10.0)
y la 1.0.0 será la salida a producción en las tiendas. En [GitHub](https://github.com/dferrandizmont/ley-al-blanco/releases)
y en TestFlight sale cada versión; Google Play y la App Store reciben varias juntas, así que pueden saltar números.

## Sin publicar

## 1.1.1 · 10-dic-2026

- Política de privacidad (1 de diciembre de 2026): nuestras respuestas de soporte salen ahora por Cloudflare, también sin seguimiento de aperturas ni de clics. Ya no usamos Resend ni Brevo.
- Portada nueva de la web: una pregunta de prueba igual que en la app, con tres preguntas reales del cuestionario; un botón «Descargar» siempre arriba; las insignias de Google Play y de la App Store; las capturas en una tira que se pasa con botones, deslizando o con las flechas del teclado, y el mismo diseño en la política de privacidad y en la página 404.
- Ley al Blanco ya está en Google Play para todos en España, sin apuntarse a la prueba.
- El resultado del simulacro muestra el tiempo total, aclara que incluye las pausas y, si supera una hora, indica «más de 60 min».
- Si el reloj del móvil se atrasa durante un simulacro, el tiempo ya no sale negativo, y la ayuda del resultado se lee mejor (más contraste).
- Las capturas de la web siguen el tema claro u oscuro de tu dispositivo.
- La política de privacidad explica por dónde pasa un correo de soporte: lo recibe Cloudflare, lo leemos en Gmail y queda una copia en Proton.
- Política de privacidad (20 de noviembre de 2026): nuestras respuestas de soporte salen ahora por Resend, sin seguimiento de aperturas ni de clics (sin píxel y con los enlaces sin cambiar); Resend guarda una copia de cada respuesta y su registro 30 días. Brevo, que ponía un píxel y cambiaba los enlaces, solo se usó para correos de prueba del titular; la política explica qué queda allí y cuándo se borra.

## 1.1.0 · 13-nov-2026

- La app también puede pedir una valoración en Google Play tras aprobar simulacros; en Ajustes › Ayuda tienes la nueva fila «Valorar Ley al Blanco».

## 1.0.1 · 12-nov-2026

- En iPhone, después de aprobar tu primer simulacro de cada versión, puede aparecer el aviso de Apple para valorar la app. Es el diálogo del sistema: la app no envía nada y Apple decide si se muestra.

## 1.0.0 · 09-nov-2026

- Viajar o cambiar de zona horaria ya no rompe la racha de la pregunta del día ni adelanta los repasos: cada repaso se queda en el día que le tocaba y la racha sobrevive al viaje.
- Abrir una pregunta de la revisión de un simulacro lleva siempre a esa pregunta, también desde el resultado, el historial, Inicio o un enlace directo.
- La exportación de progreso conserva también la racha de la pregunta del día: al cambiar de móvil no se pierde, y al importar se reemplaza la del móvil (un archivo sin racha la borra).
- «PROBABILIDAD DE APROBAR» en Inicio ya no se parte a mitad de palabra con la letra al máximo en iPhone, ni con negrita.
- Si la teoría no se puede cargar, Inicio sigue mostrando «Teoría» y la pantalla explica qué ha pasado, con un botón «Reintentar». Tu progreso no se ve afectado, y un contenido que no supera la comprobación nunca se muestra.
- Si la app no puede arrancar porque falla la lectura de los ajustes del móvil, ahora lo explica, recuerda que tus datos siguen ahí y ofrece «Reintentar», en vez de quedarse en negro.

## 0.9.6 · 07-nov-2026

- Primera versión para iPhone, ya en la App Store (España):
  https://apps.apple.com/es/app/ley-al-blanco-armas-d-y-e/id6831621176
- En iPhone vuelve a funcionar el gesto de deslizar desde el borde izquierdo para volver atrás, y las pantallas
  se abren con su animación en iPhone y en Android (antes cambiaban de golpe).
- El APK de GitHub y la versión de Google Play llevan el mismo número de compilación, así que también se puede
  volver del APK a Google Play sin desinstalar. En la 0.9.5 solo funcionaba de Google Play al APK.

## 0.9.5 · 03-nov-2026

- La versión de Google Play y el APK de GitHub llevan ahora la misma firma, así que se puede pasar de Google Play
  al APK sin desinstalar y sin perder el progreso (del APK a Google Play, desde la versión siguiente). Quien tenga una versión de Google Play anterior a esta tiene que
  desinstalarla una vez (antes, exportar el progreso en Ajustes, Tus datos).

## 0.9.4 · 31-oct-2026

- Nueva web: https://leyalblanco.mainshai.com, con descargas, capturas, preguntas frecuentes y la política de
  privacidad completa en https://leyalblanco.mainshai.com/privacy/. Las direcciones antiguas de GitHub Pages llevan
  a la nueva.
- El correo de soporte pasa a ser leyalblanco@mainshai.com, también en «Escribir a soporte» y «¿Ves un error?
  Avísanos» desde la próxima versión.
- El README pasa a la plantilla común: versión en inglés (`README.md`) y en español (`README.es.md`), y las instrucciones de compilar y probar salen a `CONTRIBUTING.md` y `CONTRIBUTING.es.md`.

## 0.9.3 · 29-oct-2026

- Con la letra muy grande en una pantalla pequeña, los títulos de los temas (en Inicio, en la lista y en el lector de
  teoría) y la fecha y la hora de «Tus simulacros» ya no se parten a mitad de palabra.
- La tarjeta de un tema ya practicado avisa cuando el dominio es 0 %: «Por debajo del azar: repasa la teoría».
- El contador de la práctica por tema dice cuántas preguntas quedan («1 de 67 pendientes»).
- Las tarjetas de cifras cuya respuesta remite a las anteriores («Las dos anteriores…», «Ambas…») muestran las tres
  opciones. Al girar una tarjeta se lee «La respuesta», sin dar por hecho que la sabías.
- Las claves de teoría empiezan en mayúscula y los resúmenes de los temas 3, 4 y 5 y de AEM ya no repiten «Clave para
  el examen»: la frase que le sigue empieza en mayúscula.
- El buscador del glosario se anuncia con el lector de pantalla, y al borrar una búsqueda el teclado sigue abierto.
- «Siguiente» y «¿Ves un error? Avísanos» quedan separados en la práctica.
- «Practicar este tema» ocupa menos espacio con letra grande, y las barras de aciertos por tema del resultado quedan
  alineadas.
- «Tus simulacros» aparece también sin entregas, y cada simulacro muestra la fecha y la hora.
- Al importar el progreso, el aviso distingue una fecha u hora no válida de un archivo dañado.
- «Continuar» deja para el final las preguntas que acabas de responder.
- Con la letra muy grande en pantallas pequeñas, los avisos (entregar o salir del simulacro, importar el progreso…) se
  pueden desplazar y ya no cortan la última línea.

## 0.9.2 · 28-oct-2026

- La pregunta sobre las multas de las infracciones graves (tema 5) muestra ya el símbolo «€» en sus tres opciones: el
  cuestionario oficial lo traía como «_» por un fallo tipográfico.
- iOS (en preparación): la app declara a Apple que no recoge datos ni rastrea, y ya no pregunta por el cifrado en
  cada subida.
- iOS (en preparación): la primera versión será solo para iPhone. Se declara a Apple el uso de la comprobación de
  espacio en disco que hace la base de datos.

## 0.9.1 · 26-oct-2026

Primera versión pública: APK en GitHub y prueba cerrada en Google Play.

- Las 423 preguntas del cuestionario, cada una con una explicación propia y su artículo cuando lo hay.
- Práctica por temas, simulacros ilimitados de 20 preguntas (apto con 16), repaso de fallos y repetición espaciada.
- Teoría de los 7 temas, la prueba práctica, la autorización especial para menores (AEM) y un glosario.
- «Cifras y plazos», tarjetas de cifras, pregunta del día con racha y buscador.
- Exportar e importar el progreso; modo claro y oscuro.
- Totalmente gratuita y de código abierto: sin cuenta, sin anuncios, sin compras y sin conexión. La app no pide
  ningún permiso y nada sale del móvil.
- Ajustes incluye las licencias de código abierto.

## 0.9.0 · 26-oct-2026 (retirada)

Primera versión gratuita y de código abierto. Se retiró el mismo día porque el correo de soporte no era el público;
la 0.9.1 es el mismo código con el correo corregido.

## Versiones de prueba anteriores

Hasta la 0.8.3 fueron versiones de prueba privadas, con un modelo de pago único que se retiró en la 0.9.0.

### 0.8.3 · 26-oct-2026

- Importar de nuevo un fichero de progreso ya no duplica ni mezcla los intentos de un simulacro.
- Los ficheros de progreso con fechas imposibles se rechazan en lugar de cambiarlas sin avisar.
- Las tarjetas de Inicio y de Teoría se pueden activar con TalkBack y VoiceOver.
- El buscador de Teoría y el glosario ya no ocultan resultados al cambiar de búsqueda.
- El contador de fallos de cada tema ya no se desborda en pantallas pequeñas con letra grande.

### 0.8.2 · 25-oct-2026

- El resultado del simulacro muestra el tiempo empleado.

### 0.8.1 · 24-oct-2026

- Tarjetas de cifras: ves el enunciado, piensas la respuesta y le das la vuelta para ver la correcta, la explicación
  y el artículo.

### 0.8.0 · 23-oct-2026

- Nombre nuevo: «Ley al Blanco».
- En el simulacro puedes marcar preguntas como dudosas y verlas en el mapa.
- Buscador entre las 423 preguntas, sin tildes ni mayúsculas.
- Modo «Cifras y plazos» con las preguntas de números, edades, plazos e importes.
- Pregunta del día en Inicio, con racha de días seguidos.

### 0.7.1 · 23-oct-2026

- Listas de Fallos y del simulacro más coherentes, con los mismos iconos y cifras alineadas.

### 0.7.0 · 23-oct-2026

- Puedes retomar el simulacro que dejaste sin entregar, ver «Tus simulacros» y revisar las 20 preguntas.
- Ficha de cada fallo con la respuesta correcta, la tuya, la explicación y «Ver la teoría del tema».
- «Clave para el examen» y mejoras de accesibilidad: tablas legibles con texto grande, botones de 48 dp, mejor
  contraste en modo oscuro.
- Solo en vertical en móviles.
- El tema 1 recoge que el armero debe ser de al menos grado I (Resolución de 4 de diciembre de 2024).

### 0.6.0 · 20-oct-2026

- Glosario de 107 términos, con buscador, y lectura sobre la autorización especial para menores (AEM).
- Exportar e importar el progreso para pasarlo a otro móvil.

### 0.5.0 · 19-oct-2026

- Teoría de cada tema, con tablas y el recuadro «Lo que más cae».
- Lectura sobre la prueba práctica, con esquemas dibujados y sin imágenes de armas.

### 0.4.0 · 19-oct-2026

- Icono y pantalla de carga propios, en claro y oscuro.

### 0.3.0 · 19-oct-2026

- Explicación propia en las 423 preguntas, con el artículo de la norma en que se apoya.
- Avisos donde la ley vigente ha cambiado respecto al cuestionario, sin tocar la respuesta oficial.
- Botón «¿Ves un error? Avísanos» bajo cada explicación.

### 0.2.0 · 19-oct-2026

- Ajustes: apariencia (sistema, claro u oscuro), datos del banco de preguntas con su fuente y aviso legal.
- El simulacro ya no se interrumpe con el botón atrás y la práctica sigue donde la dejaste.

### 0.1.0 · 19-oct-2026

- Primera versión de prueba: Inicio con la probabilidad de aprobar, práctica por tema, simulacro de 20 preguntas con
  el reparto real por temas y repaso de fallos, en modo claro y oscuro.
