#!/usr/bin/env python3
# Sandbox Analyzer - Professional, multi-file safe & simulated

import http.server
import socketserver
import webbrowser
import os
import json
import tempfile
import hashlib
import time
import math

PORT = 8080
HOST = '127.0.0.1'

SUSPICIOUS_KEYWORDS = [
    b'CreateProcess', b'WinExec', b'System32', b'Runtime', b'exec(', b'eval(', b'system(', b'popen', b'cmd.exe',
    b'\\powershell', b'base64', b'http://', b'https://'
]

def shasum(data, algo='sha256'):
    h = hashlib.new(algo)
    h.update(data)
    return h.hexdigest()

def entropy(data: bytes):
    if not data: return 0.0
    freq = [0]*256
    for b in data: freq[b]+=1
    ent = 0.0; l = len(data)
    for c in freq:
        if c==0: continue
        p = c/l
        ent -= p * math.log2(p)
    return ent

def extract_strings(b: bytes, min_len=4):
    res = []
    cur = bytearray()
    for ch in b:
        if 32 <= ch <= 126: cur.append(ch)
        else:
            if len(cur) >= min_len:
                try: res.append(cur.decode('utf-8',errors='ignore'))
                except: res.append(str(cur))
            cur = bytearray()
    if len(cur) >= min_len: res.append(cur.decode('utf-8',errors='ignore'))
    return res

def analyze_file(path):
    with open(path,'rb') as f: data = f.read()
    s256 = shasum(data,'sha256')
    s1 = shasum(data,'md5')
    size = len(data)
    ent = entropy(data)
    strs = extract_strings(data,4)
    ftype = 'Unknown'
    signatures = {'has_pe': False, 'has_elf': False}
    if data[:2] == b'MZ': ftype='PE Windows'; signatures['has_pe']=True
    elif data[:4] == b'\x7fELF': ftype='ELF Linux'; signatures['has_elf']=True
    sus_keywords = [s.decode('utf-8','ignore') for s in SUSPICIOUS_KEYWORDS if s in data]
    high_entropy_sections = [s for s in strs if entropy(s.encode('utf-8'))>7.5]
    timeline = []
    for i in range(8):
        timeline.append({
            't': time.time() - (8-i)*180,
            'title': f'Event #{i+1}',
            'note': 'Simulated behavior',
            'sev': ['low','med','high'][i%3]
        })
    return {
        'filename': os.path.basename(path),
        'size': size,
        'sha256': s256,
        'md5': s1,
        'f_type': ftype,
        'entropy': ent,
        'sample_strings': strs[:100],
        'suspicious_count': len(sus_keywords),
        'keywords': sus_keywords,
        'high_entropy_sections': high_entropy_sections,
        'signatures': signatures,
        'timeline': timeline
    }

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path=='/upload':
            length = int(self.headers['Content-Length'])
            body = self.rfile.read(length)
            try:
                boundary = self.headers['Content-Type'].split('=')[1].encode()
                parts = body.split(b'--'+boundary)
                file_data = None
                for p in parts:
                    if b'Content-Disposition' in p and b'name="file"' in p:
                        file_data = p.split(b'\r\n\r\n',1)[1].rsplit(b'\r\n',1)[0]
                        break
                if file_data is None: raise ValueError('No file')
                with tempfile.NamedTemporaryFile(delete=False) as tmp:
                    tmp.write(file_data); tmp.flush()
                    report = analyze_file(tmp.name)
                self.send_response(200); self.send_header('Content-Type','application/json'); self.end_headers()
                self.wfile.write(json.dumps(report).encode())
            except Exception as e:
                self.send_response(500); self.end_headers(); self.wfile.write(str(e).encode())
        else:
            self.send_response(404); self.end_headers()

# -----------------------------
# GET: سرو فایل‌های استاتیک و HTML
# -----------------------------
class StaticHandler(Handler):
    def do_GET(self):
        if self.path=='/' or self.path.startswith("/index"):
            path = 'index.html'
            if os.path.isfile(path):
                with open(path,'r',encoding='utf-8') as f: content = f.read()
                self.send_response(200)
                self.send_header('Content-Type','text/html; charset=utf-8')
                self.end_headers()
                self.wfile.write(content.encode('utf-8'))
            else: self.send_response(404); self.end_headers()
        else:
            # اجازه بده SimpleHTTPRequestHandler فایل‌های CSS/JS و تصویر رو سرو کنه
            super().do_GET()

def start_server():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))  # مسیر صحیح
    with socketserver.TCPServer((HOST, PORT), StaticHandler) as httpd:
        print(f"Server running at http://{HOST}:{PORT}")
        webbrowser.open(f'http://{HOST}:{PORT}/index.html')
        httpd.serve_forever()

if __name__=='__main__':
    start_server()
