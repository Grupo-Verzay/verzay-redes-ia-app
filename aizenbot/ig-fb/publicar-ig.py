# Publica en Instagram @aizenbots una pieza aprobada de aizenbot/ig-fb.
# Uso: python3 -I publicar-ig.py <clave>   (claves en PIEZAS)
# Lee META_AIZENBOT_PAGE_TOKEN del entorno; nunca la imprime.
# Las piezas se sirven desde la App (frontend-ia-app, public/redes-aizenbot/).
import json, os, re, sys, time, urllib.parse, urllib.request

IG = '17841468327672822'
API = 'https://graph.facebook.com/v21.0'
U = 'https://agente.ia-app.com/redes-aizenbot'
AQUI = os.path.dirname(os.path.abspath(__file__))

# clave: (tipo, archivos, índice del texto en README.md)
PIEZAS = {
    's1-carrusel': ('carrusel', [f'semana-1/lunes-carrusel-{i}.jpg' for i in range(1, 8)], 0),
    's1-reel': ('reel', ['semana-1/miercoles-reel-1147.mp4'], 1),
    's1-caso': ('imagen', ['semana-1/viernes-caso-optica.jpg'], 2),
    's2-carrusel': ('carrusel', [f'semana-2/lunes-carrusel-{i}.jpg' for i in range(1, 7)], 3),
    's2-reel': ('reel', ['semana-2/miercoles-reel-nota-de-voz.mp4'], 4),
    's2-caso': ('imagen', ['semana-2/viernes-caso-gimnasio.jpg'], 5),
}

TOKEN = os.environ['META_AIZENBOT_PAGE_TOKEN']


def llamar(ruta, datos=None):
    datos = dict(datos or {}, access_token=TOKEN)
    if ruta.endswith('?get'):
        url = f"{API}/{ruta[:-4]}?{urllib.parse.urlencode(datos)}"
        req = urllib.request.Request(url)
    else:
        req = urllib.request.Request(f'{API}/{ruta}', data=urllib.parse.urlencode(datos).encode())
    try:
        return json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e:
        cuerpo = e.read().decode()[:500]
        raise SystemExit(f'Error de Meta en {ruta.split("?")[0]}: {cuerpo}')


def esperar(cid):
    for _ in range(60):
        st = llamar(f'{cid}?get', {'fields': 'status_code'}).get('status_code')
        if st == 'FINISHED':
            return
        if st in ('ERROR', 'EXPIRED'):
            raise SystemExit(f'Contenedor {cid} en estado {st}')
        time.sleep(10)
    raise SystemExit(f'Contenedor {cid} no terminó a tiempo')


def main():
    clave = sys.argv[1]
    tipo, archivos, n = PIEZAS[clave]
    texto = re.findall(r'```\n(.*?)```', open(os.path.join(AQUI, 'README.md')).read(), re.S)[n].strip()
    if tipo == 'imagen':
        cid = llamar(f'{IG}/media', {'image_url': f'{U}/{archivos[0]}', 'caption': texto})['id']
    elif tipo == 'reel':
        cid = llamar(f'{IG}/media', {'media_type': 'REELS', 'video_url': f'{U}/{archivos[0]}', 'caption': texto, 'share_to_feed': 'true'})['id']
    else:
        hijos = [llamar(f'{IG}/media', {'image_url': f'{U}/{a}', 'is_carousel_item': 'true'})['id'] for a in archivos]
        for h in hijos:
            esperar(h)
        cid = llamar(f'{IG}/media', {'media_type': 'CAROUSEL', 'children': ','.join(hijos), 'caption': texto})['id']
    esperar(cid)
    mid = llamar(f'{IG}/media_publish', {'creation_id': cid})['id']
    link = llamar(f'{mid}?get', {'fields': 'permalink'}).get('permalink')
    print(json.dumps({'clave': clave, 'id': mid, 'enlace': link}))


if __name__ == '__main__':
    main()
