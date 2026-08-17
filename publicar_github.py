import urllib.request, urllib.parse, json, os, zipfile, io

# ============================================
# PUBLICAR EN GITHUB PAGES (usando API)
# ============================================
# Necesitas un token de GitHub:
# 1. Ve a https://github.com/settings/tokens
# 2. Dale "Generate new token (classic)"
# 3. Marca "repo" 
# 4. Copia el token
# ============================================

TOKEN = ""  # <-- PEGA TU TOKEN AQUI
REPO_NAME = "sismos-mexico"

if not TOKEN:
    print("NECESITAS UN TOKEN DE GITHUB")
    print("")
    print("PASO 1: Ve a https://github.com/settings/tokens")
    print("PASO 2: Dale 'Generate new token (classic)'")
    print("PASO 3: Marca la casilla 'repo'")
    print("PASO 4: Dale 'Generate token'")
    print("PASO 5: Copia el token y pegalo en este script")
    print("         (linea: TOKEN = 'tu-token-aqui')")
    print("PASO 6: Vuelve a ejecutar: py publicar_github.py")
    exit()

def api_call(method, url, data=None):
    headers = {
        "Authorization": f"token {TOKEN}",
        "Accept": "application/vnd.github.v3+json",
        "User-Agent": "Python"
    }
    if data:
        data = json.dumps(data).encode()
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        resp = urllib.request.urlopen(req)
        return json.loads(resp.read())
    except urllib.error.HTTPError as e:
        error_body = e.read().decode()
        print(f"Error {e.code}: {error_body}")
        return None

# 1. Crear repositorio
print("Creando repositorio...")
result = api_call("POST", "https://api.github.com/user/repos", {
    "name": REPO_NAME,
    "description": "Registro de Sismos y Modelos de Prediccion - Mexico 2000-2025",
    "auto_init": False,
    "public": True
})

if not result:
    print("Error creando repositorio. Verifica tu token.")
    exit()

print(f"Repositorio creado: https://github.com/TU_USUARIO/{REPO_NAME}")

# 2. Subir archivos
def upload_file(filepath, github_path):
    with open(filepath, "rb") as f:
        content = f.read()
    import base64
    b64 = base64.b64encode(content).decode()
    result = api_call("PUT", f"https://api.github.com/repos/TU_USUARIO/{REPO_NAME}/contents/{github_path}", {
        "message": f"Add {github_path}",
        "content": b64
    })
    if result:
        print(f"  Subido: {github_path}")
    else:
        print(f"  Error: {github_path}")

print("Subiendo archivos...")
base = os.path.dirname(os.path.abspath(__file__))

files_to_upload = [
    ("index.html", "index.html"),
    ("package.json", "package.json"),
    ("css/styles.css", "css/styles.css"),
    ("js/data.js", "js/data.js"),
    ("olap/index.html", "olap/index.html"),
    ("abrir_servidor.py", "abrir_servidor.py"),
]

for local, remote in files_to_upload:
    local_path = os.path.join(base, local)
    if os.path.exists(local_path):
        upload_file(local_path, remote)

# 3. Habilitar GitHub Pages
print("Habilitando GitHub Pages...")
api_call("PUT", f"https://api.github.com/repos/TU_USUARIO/{REPO_NAME}/pages", {
    "source": {"branch": "main", "path": "/"}
})

print("")
print("=" * 50)
print("  PUBLICADO!")
print(f"  https://TU_USUARIO.github.io/{REPO_NAME}")
print("=" * 50)
print("  GitHub Pages se activa en 1-2 minutos")
