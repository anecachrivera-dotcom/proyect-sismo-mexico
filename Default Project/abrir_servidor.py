import http.server, socketserver, os, webbrowser, sys

PORT = 8000
DIR = os.path.dirname(os.path.abspath(__file__))
os.chdir(DIR)

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

print("=" * 50)
print("  SERVIDOR LOCAL - Proyecto Sismos Mexico")
print("=" * 50)
print(f"  Sitio principal:  http://localhost:{PORT}/index.html")
print(f"  Cubo OLAP 3D:     http://localhost:{PORT}/olap/index.html")
print("=" * 50)
print("  Ctrl+C para parar el servidor")
print("=" * 50)

try:
    webbrowser.open(f"http://localhost:{PORT}/index.html")
except:
    pass

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
