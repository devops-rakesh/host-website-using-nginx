# Phase 7 - Testing and Troubleshooting

[Return to README](../README.md)

## Verified implementation snapshot - 29 December 2026

| Test | Result |
|---|---|
| Public website | 200 OK; desktop screenshot |
| Nginx syntax | Successful |
| API direct / reverse proxy | 200 application/json |
| DNS | A record resolved to EC2 |
| HTTPS | 200 OK |
| HTTP redirect | 301 |
| HTTPS API | status UP |
| Certificate renewal dry-run | All simulated renewals succeeded |
| Backend systemd | Active and enabled after conflict resolved |
| Firewall | UFW active |

## Repeatable smoke test

```bash
sudo nginx -t
systemctl is-active nginx portfolio-backend certbot.timer
systemctl is-enabled nginx portfolio-backend
sudo ss -lntp | grep -E ':(80|443|5000)[[:space:]]'
curl -fsS -o /dev/null -w 'HTTPS website: %{http_code}\n' https://portfolio.devopsfactory.in/
curl -sSI http://portfolio.devopsfactory.in/
curl -fsS http://127.0.0.1:5000/api/health; echo
curl -fsS https://portfolio.devopsfactory.in/api/health; echo
sudo ufw status
sudo certbot certificates
```

Check status, content type and body, not only the HTTP status code. A 200 HTML page from an API was an actual incident.

## Incident record

| Problem | Evidence | Resolution |
|---|---|---|
| Remote repository not found | Incorrect placeholder username | Corrected origin URL and checked remote |
| GH007 | Push rejected for personal email | Used noreply author email and amended unpublished commit |
| API returned HTML | 200 text/html instead of JSON | Added effective /api/ location and reloaded Nginx |
| Backend inactive | Manual Node process occupied port 5000 | Verified owner, stopped only that process, restarted unit |
| TLS not initially available | Certificate not yet issued | Re-ran Certbot with valid registration input and verified TLS |
| Old key denied | Old authorization removed | New passphrase-protected Ed25519 key worked |

```mermaid
flowchart TD
    A[API unhealthy] --> B[Check HTTPS status and content type]
    B --> C{JSON expected?}
    C -->|HTML| D[Review Nginx location and active config]
    C -->|502 or 504| E[Check backend unit and listener]
    D --> F[Validate config and reload]
    E --> G[Inspect logs and resolve process issue]
    F --> H[Repeat health check]
    G --> H
```

```bash
sudo nginx -T
sudo journalctl -u portfolio-backend -n 30 --no-pager
sudo tail -n 30 /var/log/nginx/portfolio-error.log
sudo tail -n 30 /var/log/nginx/portfolio-access.log
```

Avoid posting raw configurations or logs until reviewed for secrets and client addresses.

## Remaining acceptance checks

Run during an approved maintenance window, because restarting Nginx or rebooting temporarily interrupts traffic. Keep independent SSH access available.

```bash
sudo nginx -t && sudo systemctl restart nginx
curl -fsS https://portfolio.devopsfactory.in/api/health; echo
curl -fsS -o /dev/null -w '%{http_code}\n' https://portfolio.devopsfactory.in/
```

Then, if downtime is acceptable, run `sudo reboot`; reconnect with the replacement key and repeat the smoke test. Record the actual result before marking reboot persistence PASS. Check all five navigation sections on desktop and mobile, review AWS security group rules, and capture reviewed evidence. No dedicated client-side route test or reboot recovery result was supplied. Core deployment is verified, but these checks remain open.

## Git implementation checkpoint

Implementation commit `67a2d35` was pushed to main; the terminal showed the local branch up to date and clean. Final documentation must be committed separately.
