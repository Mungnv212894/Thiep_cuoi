#!/usr/bin/env sh
# Chạy thiệp cưới trên macOS / Linux
cd "$(dirname "$0")" && python3 server/server.py --open "$@"
