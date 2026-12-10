#!/usr/bin/env python3
"""
Servidor SPA para Gigiflix.
Serve arquivos estáticos normalmente e, para qualquer rota que não corresponda
a um arquivo físico, devolve o index.html (permite o React Router funcionar).
"""
import http.server
import socketserver
import os
import urllib.parse

PORT = 5173
ROOT = os.path.dirname(os.path.abspath(__file__))


class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        # Remove query string para verificar arquivo físico
        file_path = os.path.join(ROOT, path.lstrip('/'))

        # Se o arquivo físico existir, serve normalmente
        if os.path.isfile(file_path):
            return super().do_GET()

        # Caso contrário (rota SPA como /search, /movie/123, etc.), serve index.html
        self.path = '/index.html'
        return super().do_GET()


if __name__ == '__main__':
    os.chdir(ROOT)
    with socketserver.TCPServer(('', PORT), SPAHandler) as httpd:
        print(f"Gigiflix servidor rodando em http://localhost:{PORT}/")
        print("Pressione Ctrl+C para parar")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor parado.")
            httpd.server_close()
