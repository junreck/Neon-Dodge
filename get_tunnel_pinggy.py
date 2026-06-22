import subprocess
import re
import sys
import os
import time

print("Launching auto-reconnecting Pinggy SSH tunnel...", flush=True)

url_file = "tunnel_url.txt"

while True:
    print("Starting Pinggy SSH client connection...", flush=True)
    process = subprocess.Popen(
        "ssh -p 443 -T -o StrictHostKeyChecking=no -o UserKnownHostsFile=NUL -o ExitOnForwardFailure=yes -o ServerAliveInterval=15 -o ServerAliveCountMax=3 -R0:127.0.0.1:8080 qr@free.pinggy.io",
        shell=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1
    )
    
    for line in iter(process.stdout.readline, ""):
        print(line, end="", flush=True)
        match = re.search(r'https?://[a-zA-Z0-9\-\.]+\.pinggy\.link', line)
        if match:
            url = match.group(0)
            print(f"\n[Pinggy Monitor] Captured active URL: {url}", flush=True)
            try:
                if os.path.exists(url_file):
                    try:
                        os.remove(url_file)
                    except:
                        pass
                with open(url_file, "w", encoding="utf-8") as f:
                    f.write(url)
            except Exception as e:
                print(f"[Pinggy Monitor] Error writing URL: {e}", flush=True)
                
    print("Pinggy SSH client connection closed. Restarting in 3 seconds...", flush=True)
    time.sleep(3)
