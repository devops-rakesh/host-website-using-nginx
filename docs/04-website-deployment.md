# Phase 4 - Production Website Deployment

[Return to README](../README.md)

## Build and publish

```bash
cd ~/internship-projects/host-website-using-nginx/frontend
npm ci
npm run build
sudo mkdir -p /var/www/nginx-portfolio
sudo cp -a dist/. /var/www/nginx-portfolio/
sudo chown -R root:root /var/www/nginx-portfolio
sudo find /var/www/nginx-portfolio -type d -exec chmod 755 {} \;
sudo find /var/www/nginx-portfolio -type f -exec chmod 644 {} \;
```

Root ownership and read-only permissions for Nginx are the recommended commands; deployed permissions were not separately captured. New hashed assets can coexist with older ones; clean stale assets only after confirming the new release.

## HTTP bootstrap server block

On a fresh instance, create `/etc/nginx/sites-available/nginx-portfolio.conf` using the HTTP-only configuration below. Add the API location in phase 5. Do not install the committed post-Certbot TLS config before the certificate exists.

```nginx
server {
    listen 80;
    server_name portfolio.devopsfactory.in;
    root /var/www/nginx-portfolio;
    index index.html;
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/nginx-portfolio.conf /etc/nginx/sites-enabled/nginx-portfolio.conf
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
curl -I http://localhost
```

Run symlink creation once on a fresh server. The deployed configuration includes domain, API and TLS additions. The fallback supports client-side routing; this portfolio uses section anchors.

```mermaid
flowchart LR
    S[Source code] --> B[npm run build]
    B --> D[dist]
    D --> W["/var/www/nginx-portfolio"]
    W --> N[Nginx]
    N --> U[Browser]
```

The public website loaded before HTTPS was configured.

![Deployed project section](../screenshots/portfolio-projects.png)
