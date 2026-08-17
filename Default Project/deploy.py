import urllib.request, json, os, base64, sys

# ============================================
# DEPLOY A GITHUB PAGES - UN SOLO COMANDO
# ============================================
# Ejecuta: py deploy.py
# ============================================

print("=" * 50)
print("  DEPLOY A GITHUB PAGES")
print("=" * 50)
print()

# Pedir token
token = input("Pega tu token de GitHub: ").strip()
if not token:
    print("Necesitas un token. Crealo en:")
    print("https://github.com/settings/tokens/new?scopes=repo&name=sismos")
    sys.exit()

username = input("Tu usuario de GitHub: ").strip()
if not username:
    print("Escribe tu usuario de GitHub")
    sys.exit()

REPO = "sismos-mexico"
BASE = os.path.dirname(os.path.abspath(__file__))

def api(method, path, data=None):
    url = f"https://api.github.com{path}"
    headers = {"Authorization": f"token {token}", "Accept": "application/vnd.github.v3+json", "User-Agent": "Python"}
    body = json.dumps(data).encode() if data else None
    if body:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        resp = urllib.request.urlopen(req)
        return json.loads(resp.read())
    except urllib.error.HTTPError as e:
        err = json.loads(e.read())
        print(f"  ERROR {e.code}: {err.get('message', err)}")
        return None

def upload(path, github_path):
    with open(os.path.join(BASE, path), "rb") as f:
        content = base64.b64encode(f.read()).decode()
    r = api("PUT", f"/repos/{username}/{REPO}/contents/{github_path}", {
        "message": f"Add {github_path}", "content": content
    })
    status = "OK" if r else "FAIL"
    print(f"  [{status}] {github_path}")

# 1. Crear repositorio
print()
print("1/4 Creando repositorio...")
r = api("POST", "/user/repos", {"name": REPO, "public": True, "auto_init": False, "description": "Registro de Sismos y Modelos de Prediccion - Mexico 2000-2025"})
if not r:
    print("No se pudo crear el repositorio. Verifica tu token.")
    sys.exit()
print(f"  Repositorio: https://github.com/{username}/{REPO}")

# 2. Subir archivos
print()
print("2/4 Subiendo archivos...")
files = [
    ("index.html", "index.html"),
    ("package.json", "package.json"),
    ("css/styles.css", "css/styles.css"),
    ("js/data.js", "js/data.js"),
    ("olap/index.html", "olap/index.html"),
]
for local, remote in files:
    if os.path.exists(os.path.join(BASE, local)):
        upload(local, remote)

# 3. Activar GitHub Pages
print()
print("3/4 Activando GitHub Pages...")
r = api("PUT", f"/repos/{username}/{REPO}/pages", {"source": {"branch": "main", "path": "/"}})
if r:
    print("  GitHub Pages activado")
else:
    print("  Pages se activa automaticamente, espera 2 minutos")

# 4. Resultado
print()
print("4/4 LISTO!")
print()
print("=" * 50)
print(f"  TU SITIO ESTA EN:")
print(f"  https://{username}.github.io/{REPO}")
print("=" * 50)
print("  Espera 1-2 minutos y recarga la pagina")
print("=" * 50)
