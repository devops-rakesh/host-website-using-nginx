# Phase 6 - DNS and HTTPS

[Return to README](../README.md)

An existing domain was used. GoDaddy DNS contained an A record for portfolio.devopsfactory.in pointing to the instance's public IPv4. Windows nslookup confirmed resolution. No additional VPC or load balancer was required.

```mermaid
flowchart LR
    B[Browser] -->|Resolve hostname| D[DNS A record]
    D -->|Public IPv4| B
    B -->|HTTP 80| N[Nginx redirect]
    N -->|301| B
    B -->|HTTPS 443| T[Nginx TLS endpoint]
    C[Certbot renewal timer] --> T
```

Set `server_name portfolio.devopsfactory.in;` in the HTTP server block. Ensure DNS points to EC2 and inbound HTTP/HTTPS are permitted.

```bash
sudo nginx -t && sudo systemctl reload nginx
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d portfolio.devopsfactory.in --redirect
sudo nginx -t
curl -I http://portfolio.devopsfactory.in
curl -I https://portfolio.devopsfactory.in
curl -fsS https://portfolio.devopsfactory.in/api/health
sudo certbot certificates
sudo certbot renew --dry-run
systemctl is-active certbot.timer
```

## Observed results

- Certificate issued and deployed by Certbot.
- HTTPS 200 OK; HTTP 301 redirect to HTTPS; API returned UP over HTTPS.
- ECDSA certificate expiry in the provided snapshot: 29 March 2027, 10:19:28 UTC.
- Renewal dry-run succeeded; certbot.timer active.
- Nginx listened on 443. UFW active with Nginx Full allowed.

The live Nginx configuration was copied back to the repository after Certbot rewrote it. Certificate and private-key files remain on the server. Never commit their contents. The dry-run simulates renewal; it does not prove a later real renewal. Check DNS after instance stop/start if the public IP changes.
