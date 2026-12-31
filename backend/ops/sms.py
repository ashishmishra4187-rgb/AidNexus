"""Local SMS sink. Retain a count only, never phone numbers or message text."""
from http.server import BaseHTTPRequestHandler, HTTPServer
import json

class Sink(BaseHTTPRequestHandler):
    def do_POST(self):
        data = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        if self.path != '/send' or not data.get('to') or not data.get('message'):
            return self.send_error(400)
        self.server.count += 1
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(str(self.server.count).encode())

server = HTTPServer(('0.0.0.0', 8081), Sink)
server.count = 0
server.serve_forever()
