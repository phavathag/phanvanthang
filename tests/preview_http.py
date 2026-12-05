"""HTTP fixture for genuine origin-outage PWA tests."""
import socket
from http.server import SimpleHTTPRequestHandler


class PreviewHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # Prevent the browser HTTP cache from masking missing Service Worker data.
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


def stop_origin(server):
    """Stop serving and prove the listening socket is no longer reachable."""
    address = server.server_address
    server.shutdown()
    server.server_close()
    try:
        with socket.create_connection(address, timeout=2):
            pass
    except ConnectionRefusedError:
        return
    raise AssertionError('Preview origin is still accepting connections')
