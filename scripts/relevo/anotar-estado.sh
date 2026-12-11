#!/usr/bin/env bash
# El ESTADO del puesto, solo, al empezar / pausar / cerrar una sesión de Claude
# Code (ganchos SessionStart, Stop y SessionEnd): `anotar-estado.sh activo|esperando|libre|bloqueado`.
# POST /orquestador/avance con el puesto, la rama y el estado. NADA del chat,
# de los comandos ni de los archivos: solo el nombre del puesto y la rama.
# Nunca frena al agente (3 s de tope) y SIEMPRE sale con 0; un fallo deja una
# línea en $ORQ_REGISTRO (no es mudo). Misma llave que leer-relevo.sh.
ESTADO="${1:-esperando}"
case "$ESTADO" in activo|esperando|libre|bloqueado) ;; *) exit 0 ;; esac
URL="${ORQ_MOTOR_URL:-https://backend.ia-app.com}"
REGISTRO="${ORQ_REGISTRO:-${TMPDIR:-/tmp}/orquestador-relevo-avisos.log}"
anotar() { printf '%s %s\n' "$(date -u +%FT%TZ)" "$*" >>"$REGISTRO" 2>/dev/null || true; }
command -v curl >/dev/null 2>&1 || { anotar "sin curl: no se anota el estado"; exit 0; }
[ -t 0 ] || cat >/dev/null 2>&1 || true   # el gancho recibe JSON por la entrada: no se usa
limpio() { printf '%s' "$1" | tr 'A-Z' 'a-z' | tr -c 'a-z0-9._\n-' '-' | sed 's/^-*//; s/-*$//' | cut -c1-"${2:-60}"; }
raiz="${CLAUDE_PROJECT_DIR:-$PWD}"
puesto="$(limpio "${ORQ_PUESTO:-$(basename "$raiz")}" 60)"
[ -n "$puesto" ] || puesto="puesto"
rama="$(git -C "$raiz" rev-parse --abbrev-ref HEAD 2>/dev/null | tr -c 'A-Za-z0-9._/\n-' '-' | cut -c1-120)"
ia="${ORQ_IA:-claude}"; ia="$(limpio "$ia" 40)"
cuerpo="$(printf '{"puesto":"%s","estado":"%s","rama":"%s","ia":"%s","por":"gancho"}' "$puesto" "$ESTADO" "$rama" "$ia")"
codigo="$(curl -sS -m 3 -o /dev/null -w '%{http_code}' -X POST "$URL/orquestador/avance" \
  -H "Authorization: Bearer ${ORQ_LLAVE:-proxy-injected}" -H 'Content-Type: application/json' -d "$cuerpo" 2>>"$REGISTRO")" || true
case "$codigo" in
  200) ;;
  423) anotar "ventana de la copia (07:45–08:20 UTC): no se anota el estado de $puesto" ;;
  *) anotar "no se anotó el estado de $puesto (HTTP ${codigo:-sin respuesta})" ;;
esac
exit 0
