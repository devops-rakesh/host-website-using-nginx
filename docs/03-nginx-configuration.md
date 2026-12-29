# Phase 3 - Nginx Installation and Server Configuration

[Return to README](../README.md)

Nginx accepts browser requests and serves static files. Its master process manages workers. The Linux service manager controls the process.

```bash
sudo apt update
sudo apt install nginx -y
sudo systemctl enable --now nginx
nginx -v
systemctl is-active nginx
sudo nginx -t
curl -I http://localhost
```

Observed Nginx 1.24.0 (Ubuntu), active service, valid configuration and HTTP 200.

| Path | Purpose |
|---|---|
| /etc/nginx/nginx.conf | Global configuration |
| /etc/nginx/sites-available/ | Available virtual hosts |
| /etc/nginx/sites-enabled/ | Active virtual hosts via symlink |
| /var/www/nginx-portfolio/ | React production assets |
| /var/log/nginx/ | Request and error logs |

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw status
```

UFW was verified active later. Before enabling or changing a remote firewall, preserve the working SSH session and verify SSH access. Cloud security groups must also allow the required traffic; their exact current state was not independently captured.

```mermaid
flowchart LR
    U[Internet] --> S[AWS security group]
    S --> F[UFW]
    F -->|80 or 443| N[Nginx]
    F -->|22| SSH[SSH daemon]
```
