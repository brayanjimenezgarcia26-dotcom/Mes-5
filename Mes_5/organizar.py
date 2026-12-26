"""Ordena la carpeta Mes_5 SIN cambiar el nombre de ningún archivo.

Uso (desde la terminal de VS Code, dentro de Mes_5):
    python organizar.py           -> crea las carpetas y mueve los archivos
    python organizar.py servir    -> lo anterior + abre la página en tu navegador
"""
import shutil
import sys
import webbrowser
from functools import partial
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path

BASE = Path(__file__).parent

# archivo -> carpeta donde debe quedar (los nombres NO cambian)
DESTINOS = {
    "style.css": "css",
    "script.js": "js",
    "intro.js": "js",
    "efectos.js": "js",
    "ramo.js": "js",
    "Cartamano.jpeg": "assets/img",
    "Musicafondo.mpeg": "assets/audio",
}


def organizar():
    for nombre, carpeta in DESTINOS.items():
        destino = BASE / carpeta
        destino.mkdir(parents=True, exist_ok=True)
        origen = BASE / nombre
        if origen.exists():
            shutil.move(str(origen), str(destino / nombre))
            print(f"Movido: {nombre} -> {carpeta}/")
        elif (destino / nombre).exists():
            print(f"Ya estaba en su lugar: {carpeta}/{nombre}")
        else:
            print(f"FALTA: {nombre} (ponlo dentro de la carpeta Mes_5 y vuelve a ejecutar)")
    for pagina in ("index.html", "carta.html"):
        if not (BASE / pagina).exists():
            print(f"FALTA: {pagina}")


def servir(puerto=8000):
    """Abre un servidor local para probar la página (mejor que doble clic)."""
    manejador = partial(SimpleHTTPRequestHandler, directory=str(BASE))
    servidor = HTTPServer(("localhost", puerto), manejador)
    url = f"http://localhost:{puerto}/index.html"
    print(f"\nPágina lista en {url}  (Ctrl+C para detener)")
    webbrowser.open(url)
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")


if __name__ == "__main__":
    organizar()
    if len(sys.argv) > 1 and sys.argv[1] == "servir":
        servir()