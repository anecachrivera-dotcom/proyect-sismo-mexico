import urllib.request, json, os, hashlib, sys

print("=" * 50)
print("  DEPLOY A INTERNET - SIN CUENTA")
print("=" * 50)
print()

base = os.path.dirname(os.path.abspath(__file__))
files = {}
skip = ['.git', '__pycache__', 'node_modules', '.pyc', 'deploy']

for root, dirs, fnames in os.walk(base):
    dirs[:] = [d for d in dirs if d not in skip]
    for f in fnames:
        if any(f.endswith(ext) for ext in ['.html', '.css', '.js', '.json', '.txt', '.py']):
            full = os.path.join(root, f)
            rel = os.path.relpath(full, base).replace("\\", "/")
            with open(full, "rb") as fh:
                content = fh.read()
            sha = hashlib.sha1(content).hexdigest()
            files[rel] = {"sha1": sha, "content": content, "size": len(content)}
            print(f"  + {rel} ({len(content)} bytes)")

print()
print(f"  Total: {len(files)} archivos")
print()

# Crear file digests para Netlify
file_digests = {}
for path, info in files.items():
    file_digests[path] = info["sha1"]

# 1. Crear deploy
print("1/2 Subiendo a Netlify...")
body = json.dumps({
    "files": file_digests,
    "draft": False
}).encode()

req = urllib.request.Request(
    "https://api.netlify.com/api/v1/sites",
    data=body,
    headers={
        "Content-Type": "application/json",
        "User-Agent": "Python Deploy"
    },
    method="POST"
)

try:
    resp = urllib.request.urlopen(req)
    site = json.loads(resp.read())
except urllib.error.HTTPError as e:
    err = e.read().decode()
    print(f"  Error: {err}")
    sys.exit()

site_id = site.get("id", "")
deploy_id = site.get("deploy_id", "")
ssl_url = site.get("ssl_url", site.get("url", ""))
subdomain = site.get("subdomain", "")

print(f"  Site ID: {site_id}")

# 2. Subir archivos que falten
required = site.get("required", [])
uploaded = 0

for item in required:
    path = item.get("path", "")
    sha1 = item.get("checksum", "")
    if path in files:
        req2 = urllib.request.Request(
            f"https://api.netlify.com/api/v1/deploys/{deploy_id}/files{path}",
            data=files[path]["content"],
            headers={
                "Content-Type": "application/octet-stream",
                "User-Agent": "Python Deploy"
            },
            method="PUT"
        )
        try:
            urllib.request.urlopen(req2)
            uploaded += 1
            print(f"  [OK] {path}")
        except Exception as e:
            print(f"  [FAIL] {path}: {e}")

print()
print("2/2 LISTO!")
print()
print("=" * 50)
print(f"  TU SITIO ESTA EN:")
print(f"  {ssl_url}")
print("=" * 50)
print(f"  Cubo OLAP: {ssl_url}/olap/index.html")
print("=" * 50)
print()
