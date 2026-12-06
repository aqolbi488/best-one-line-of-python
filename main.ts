import { mkdirSync, writeFileSync } from "node:fs";

// Best One Line of Python (make.fun): the program writes one line of Python
// to /output/entry.txt. The line finds this machine's network address,
// prints it, and serves the current folder over HTTP on port 8000, so any
// folder becomes a file-sharing page a phone on the same network can open.
const line =
  "import socket,http.server as h;(s:=socket.socket()).connect(('8.8.8.8',80));print(f'http://{s.getsockname()[0]}:8000');h.HTTPServer(('',8000),h.SimpleHTTPRequestHandler).serve_forever()";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
