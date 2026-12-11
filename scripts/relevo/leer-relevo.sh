#!/usr/bin/env bash
# EL RELEVO al empezar una sesión (gancho SessionStart de Claude Code): una sola
# llamada al motor y lo imprime; Claude Code lo lee como contexto. Así un
# orquestador o un puesto NUEVO arranca sabiendo reglas, pendientes, estado de
# cada puesto y lo decidido, sin que nadie se lo cuente. docs/reglas/relevo-del-orquestador.md
#
# La llave no está aquí: manda «Bearer proxy-injected» y el proxy del entorno la
# cambia por la llave de soporte (credencial de red de backend.ia-app.com). Con
# `ORQ_LLAVE` en el entorno se usa esa. Nunca frena la sesión (3 s... 10 s de tope)
# y SIEMPRE sale con 0; si no puede leerlo, lo DICE (ningún fallo mudo).
URL="${ORQ_MOTOR_URL:-https://backend.ia-app.com}"
command -v curl >/dev/null 2>&1 || { echo "[relevo] sin curl: no se pudo leer el relevo (GET $URL/orquestador/relevo.txt)"; exit 0; }
salida="$(curl -sS -m 10 -w '\n%{http_code}' "$URL/orquestador/relevo.txt" \
  -H "Authorization: Bearer ${ORQ_LLAVE:-proxy-injected}" 2>&1)" || true
codigo="${salida##*$'\n'}"
cuerpo="${salida%$'\n'*}"
if [ "$codigo" = "200" ] && [ -n "$cuerpo" ]; then
  printf '%s\n' "$cuerpo"
else
  echo "[relevo] NO se pudo leer el relevo (HTTP ${codigo:-sin respuesta}). Pídelo a mano: GET $URL/orquestador/relevo.txt con la llave de soporte (o la herramienta «relevo» del conector). Falta de Carlos si es 401: guardar la llave de soporte como credencial de red de backend.ia-app.com."
fi
exit 0
