Migra la financiación y el enlace web a Buy Me a Coffee

## Ficheros cambiados

- `README.md`: actualicé el badge en su misma posición, con el formato y texto EN de la plantilla migrada.
- `README.es.md`: actualicé el mismo badge conservando el texto localizado ES indicado en `i18n.json`.
- `web/templates/base/layout.html.j2`: cambié el destino del enlace de café; conservé `local_cafe` y la traducción dinámica.

Los enlaces nuevos usan `https://buymeacoffee.com/danielmf.dev`. No cambié otros badges, textos de gratuidad, anuncios o seguimiento.

## Coincidencias restantes

La búsqueda final exacta solicitada no devolvió coincidencias. Por tanto, no quedan referencias que clasificar como FASE 2, LEGAL/HISTÓRICO, TERCERO o TEST NEGATIVO. Las tres coincidencias iniciales estaban en los dos README y en la plantilla web; quedaron migradas.

## Gemelo

No se identificó un gemelo en este worktree. No comparé ni modifiqué otros repositorios, así que no puedo enumerar diferencias con uno.

## Comprobaciones

- `git diff --check`: correcto.
- `git diff --stat`: 3 ficheros existentes cambiados, 3 inserciones y 3 eliminaciones; `report.md` se añadió después de esa medición.
- `git grep -n -i -E 'ko[-_ ]?fi|ko--fi|danielmfdev'`: ejecutado tras los cambios; sin coincidencias (código de salida 1, esperado al no encontrar resultados).
- Búsqueda complementaria en `README.md`, `README.es.md`, `docs/` y `web/`: sin coincidencias ni enlaces antiguos.
- Comprobación literal de la URL nueva en ambos README y la plantilla web: correcta en los tres lugares.
- `check_readme.py` para este repo: `OK`.
- No ejecuté tests, analyze ni builds; el cambio se limita a documentación y plantillas.

## Dudas

Ninguna.
