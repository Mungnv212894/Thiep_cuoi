#!/usr/bin/env python3
"""
Server tĩnh cho thiệp cưới — chỉ dùng thư viện chuẩn của Python 3.8+.

  python server/server.py            # chạy ở cổng 8080
  python server/server.py --port 9000 --open

Thiệp chỉ có frontend, không có cơ sở dữ liệu. Server này chỉ phục vụ file
(index.html, assets, src...), vì trình duyệt không cho chạy ES modules khi mở
file trực tiếp (file://). Điện thoại cùng mạng Wi-Fi mở được qua địa chỉ LAN in ra khi khởi động.

Có thể thay bằng bất kỳ static server nào: `python -m http.server`, `npx serve`,
hoặc đưa cả thư mục lên GitHub Pages / Netlify / Vercel.
"""
from __future__ import annotations

import argparse
import socket
import sys
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class Handler(SimpleHTTPRequestHandler):
    server_version = "ThiepCuoi/2.0"
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript"}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        # Không cache HTML/JS/CSS khi chỉnh sửa để sửa là thấy ngay; ảnh và nhạc vẫn được cache
        if not self.path.startswith("/assets/"):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):  # giữ cửa sổ server gọn gàng
        pass


def lan_ip() -> str:
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("10.255.255.255", 1))
            return s.getsockname()[0]
    except OSError:
        return "127.0.0.1"


def main() -> None:
    sys.stdout.reconfigure(line_buffering=True)  # in địa chỉ ngay cả khi chạy nền
    ap = argparse.ArgumentParser(description="Server tĩnh cho thiệp cưới")
    ap.add_argument("--port", type=int, default=8080)
    ap.add_argument("--host", default="0.0.0.0", help="0.0.0.0 = cho phép máy khác cùng mạng truy cập")
    ap.add_argument("--open", action="store_true", help="tự mở trình duyệt")
    args = ap.parse_args()

    httpd = ThreadingHTTPServer((args.host, args.port), Handler)
    local = f"http://localhost:{args.port}"
    print("\n  ♥ Thiệp cưới đang chạy")
    print(f"    Máy này      : {local}")
    if args.host == "0.0.0.0":
        print(f"    Cùng Wi-Fi   : http://{lan_ip()}:{args.port}")
    print(f"    Tạo link mời : {local}/tao-link.html")
    print(f"    Hướng dẫn    : {local}/huong-dan.html")
    print("    Dừng server  : Ctrl + C\n")
    if args.open:
        threading.Timer(0.8, lambda: webbrowser.open(local)).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n  Đã dừng server.")


if __name__ == "__main__":
    main()
