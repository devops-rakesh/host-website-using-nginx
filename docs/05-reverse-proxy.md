# Phase 5 - Reverse Proxy and Backend Service

[Return to README](../README.md)

The Express API is reachable only on the server loopback interface. Nginx accepts public requests and forwards the API path.

```mermaid
sequenceDiagram
    participant B as Browser
    participant N as Nginx
    participant E as Express localhost:5000
    B->>N: GET /api/health
    N->>E: GET /api/health
    E-->>N: JSON status UP
    N-->>B: HTTP 200 JSON
```

The actual backend source is [server.js](../backend/server.js).

```bash
cd ~/internship-projects/host-website-using-nginx/backend
npm ci
```

Add this location inside the active Nginx server block:

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:5000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

**Why no trailing slash?** With this location prefix and no URI in proxy_pass, the original /api/health path is forwarded. A trailing slash would replace the matching /api/ prefix with /, which does not match this backend route.

Install the committed systemd unit on the existing Ubuntu layout:

```bash
cd ~/internship-projects/host-website-using-nginx
sudo cp systemd/portfolio-backend.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now portfolio-backend
sudo nginx -t && sudo systemctl reload nginx
curl -i http://127.0.0.1:5000/api/health
curl -i http://localhost/api/health
```

After TLS redirection is configured, use the HTTPS public URL for the proxy check. Unit runs as ubuntu, working directory backend/, ExecStart /usr/bin/node server.js, Restart=on-failure.

Observed response:
```json
{"status":"UP","service":"nginx-portfolio-backend"}
```

Initially Nginx responded with HTML because the API location was not effective. After correcting it, JSON was returned. Later a manually started Node process held port 5000 while systemd showed inactive. The process was identified with ss and ps, stopped, then the service was restarted. Final service active/enabled and HTTPS API returned UP.

![Public API response before HTTPS](../screenshots/reverse-proxy-response.png)
