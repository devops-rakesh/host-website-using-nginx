# Host a Website Using Nginx on AWS EC2

**INT-P01 | DevOps Internship Project | Rakesh Perala**

A React portfolio deployed on an Ubuntu EC2 instance with Nginx static hosting, a Node.js/Express health API, DNS, HTTPS and systemd process management.

| Deliverable | Link |
|---|---|
| Portfolio | [portfolio.devopsfactory.in](https://portfolio.devopsfactory.in/) |
| Health API | [/api/health](https://portfolio.devopsfactory.in/api/health) |
| GitHub | [Source repository](https://github.com/devops-rakesh/host-website-using-nginx) |
| Internship report | [INT-P01 report (PDF)](reports/INT-P01-Internship-Report.pdf) |

**Implementation snapshot:** 29 December 2026. Core deployment verified. Final acceptance checks and submission are tracked below; links depend on the EC2 instance remaining available.

## 1. Objective and scope

Develop a portfolio, build static production assets, deploy to a real Linux server, configure Nginx as a web server and reverse proxy, connect DNS, enable HTTPS, manage services, and troubleshoot. This is **one AWS EC2 server**, not a high-availability enterprise platform. No database is needed. The optional API in the brief was implemented.

## 2. Architecture

```mermaid
flowchart LR
    B["Visitor browser"] -->|"DNS lookup"| D["GoDaddy DNS: portfolio A record"]
    D -->|"EC2 public IPv4"| B
    B -->|"HTTP 80 / HTTPS 443"| S["AWS security group"]
    subgraph EC2["AWS EC2: dev-ec2-web-01, Ubuntu 24.04 LTS"]
        F["UFW firewall"] --> N["Nginx"]
        N -->|"Static files /"| R["React build: /var/www/nginx-portfolio"]
        N -->|"/api/health"| A["Express: 127.0.0.1:5000"]
        M["systemd"] -->|"Manages process"| A
        C["Certbot"] -->|"TLS certificate"| N
    end
    S --> F
    O["Administrator"] -->|"SSH 22"| S
```

DNS resolves the hostname; it does not forward HTTP traffic. Nginx terminates TLS, serves HTML/CSS/JavaScript files, and forwards API requests to the private listener.

```mermaid
sequenceDiagram
    participant B as Browser
    participant N as Nginx
    participant R as Static React files
    participant A as Express API
    B->>N: HTTP GET /
    N-->>B: 301 HTTPS redirect
    B->>N: HTTPS GET /
    N->>R: Read index.html and assets
    R-->>N: Static content
    N-->>B: 200 HTML
    B->>N: HTTPS GET /api/health
    N->>A: HTTP GET /api/health on loopback
    A-->>N: JSON status UP
    N-->>B: 200 JSON over HTTPS
```

## 3. Environment and stack

| Component | Implementation |
|---|---|
| Cloud | AWS EC2, ap-southeast-2 (Sydney) |
| Server | dev-ec2-web-01, t3.medium, 2 vCPU, 4 GiB nominal RAM |
| OS | Ubuntu 24.04.5 LTS; root filesystem 29 GB reported |
| Runtime | Node.js v26.15.1, npm 11.21.3 (as observed) |
| Frontend | React 19.3.1, Vite 8.4.6 |
| Backend | Node.js + Express, loopback port 5000 |
| Web server | Nginx 1.24.0 (Ubuntu) |
| DNS/TLS | GoDaddy A record; Let's Encrypt + Certbot |
| Source control | Git 2.43.0, GitHub via SSH |

## 4. Seven implementation phases

| Phase | Details | Status |
|---|---|---|
| 1 | [AWS EC2 and Linux environment](docs/01-environment-setup.md) | Verified |
| 2 | [React development](docs/02-react-development.md) | Build verified |
| 3 | [Nginx configuration](docs/03-nginx-configuration.md) | Verified |
| 4 | [Website deployment](docs/04-website-deployment.md) | Verified |
| 5 | [Reverse proxy and systemd](docs/05-reverse-proxy.md) | Verified |
| 6 | [DNS and HTTPS](docs/06-dns-and-https.md) | Verified |
| 7 | [Testing and troubleshooting](docs/07-testing-and-troubleshooting.md) | Core tests passed; remaining checks listed |

```mermaid
flowchart TD
    A[Prepare EC2 and Git] --> B[Develop React]
    B --> C[Install Nginx]
    C --> D[Build and deploy dist]
    D --> E[Configure API and systemd]
    E --> F[Configure DNS and TLS]
    F --> G[Test and document]
```

## 5. Repository layout

```text
host-website-using-nginx/
├── frontend/                 # React source, lockfile
├── backend/                  # Express API, lockfile
├── nginx/
│   └── nginx-portfolio.conf   # Deployed Nginx configuration
├── systemd/
│   └── portfolio-backend.service
├── docs/                     # Seven phase guides
├── screenshots/              # Reviewed evidence
├── reports/                   # Internship PDF
├── README.md
├── SECURITY.md
├── CONTRIBUTING.md
├── CHANGELOG.md
└── .gitignore
```

## 6. Deployment overview

Run on the Ubuntu EC2 instance in the existing project directory. On a fresh host, follow phases 1–6 in order, using the HTTP bootstrap configuration before issuing the certificate.

```bash
cd ~/internship-projects/host-website-using-nginx/frontend
npm ci
npm run lint
npm run build

sudo mkdir -p /var/www/nginx-portfolio
sudo cp -a dist/. /var/www/nginx-portfolio/
sudo chown -R root:root /var/www/nginx-portfolio
sudo find /var/www/nginx-portfolio -type d -exec chmod 755 {} \;
sudo find /var/www/nginx-portfolio -type f -exec chmod 644 {} \;

cd ../backend
npm ci
sudo systemctl restart portfolio-backend
sudo nginx -t && sudo systemctl reload nginx
```

The commands assume the service and Nginx configuration are installed. Vite preview is only for development verification; Nginx serves the production build without a Vite process.

## 7. Evidence

### Portfolio through custom domain

![Portfolio homepage on its custom domain](screenshots/website-domain.png)

### Featured project section (before HTTPS)

![Project section of deployed portfolio](screenshots/portfolio-projects.png)

### Reverse proxy response (initial HTTP test)

![JSON response returned through Nginx](screenshots/reverse-proxy-response.png)

The images are cropped from implementation screenshots to omit unrelated browser tabs and the server IP. HTTPS and redirect verification are recorded separately in the terminal results below.

## 8. Verified results

| Test | Observed on 29 December 2026 |
|---|---|
| React production build | PASS; Vite created dist/ |
| Nginx configuration | PASS; syntax OK, test successful |
| Static website | PASS; HTTP 200 and website screenshot |
| Direct API | PASS; HTTP 200, JSON |
| Public reverse proxy | PASS; HTTP 200, JSON |
| DNS resolution | PASS; portfolio subdomain resolved to EC2 |
| HTTPS | PASS; HTTP 200 with valid TLS |
| HTTP redirect | PASS; 301 to HTTPS |
| HTTPS API | PASS; status UP |
| Certificate renewal simulation | PASS; all simulated renewals succeeded |
| Backend service | PASS; active and enabled after process conflict resolved |
| UFW | Active; OpenSSH and Nginx Full allowed |
| GitHub | Implementation commit 67a2d35 pushed; clean and synchronized |

```json
{"status":"UP","service":"nginx-portfolio-backend"}
```

### Final acceptance checks to record

- [ ] Nginx controlled restart and website/API smoke test.
- [ ] EC2 reboot and service autostart verification.
- [ ] Browser navigation through all portfolio sections and mobile viewport.
- [ ] Review AWS security group rules (SSH restricted to trusted admin IP; HTTP/HTTPS public as needed; no 5000).
- [ ] Review public documentation and screenshots, then push and submit the report.

These are open because the supplied logs do not establish that they were completed. See phase 7 for commands.

## 9. Troubleshooting highlights

| Symptom | Diagnosis and resolution |
|---|---|
| GitHub repository not found | Corrected the placeholder remote URL; SSH authentication and remote connectivity verified. |
| GH007 private email | Configured GitHub noreply email locally, amended the unpublished commit and pushed successfully. |
| /api/health returned HTML | Nginx lacked an effective API location; added the reverse proxy and reloaded after syntax validation. |
| Backend service inactive while API worked | A manually launched Node process held port 5000; verified its identity, stopped it and restarted systemd service. |
| HTTPS unavailable before certificate | Completed DNS and Certbot issuance, tested 443, redirection and renewal simulation. |
| Old SSH key rejected | Expected after key rotation; used verified replacement key from Windows. |

## 10. Security, operations and cost

- Backend binds to loopback; no public port 5000 is required.
- UFW is active; review the cloud security group separately. UFW's SSH rule currently allows any source; a restricted cloud SSH rule is recommended.
- SSH key rotation performed; do not publish private keys, tokens, personal emails or raw recordings.
- Certbot timer was active and renewal dry-run succeeded; the certificate was valid until 29 March 2027 at the snapshot. Actual subsequent renewals are not yet evidenced.
- EC2 and storage/public IPv4 can incur charges; review billing. If using a non-static public IP, verify DNS after stopping/starting the instance.
- Single-instance failure affects both frontend and API; no HA, automated CI/CD, database or monitoring platform is claimed.

## 11. Interview-ready explanation

> I deployed my React portfolio on an AWS EC2 Ubuntu server. I used Vite to generate production assets and configured Nginx to serve the files. For the backend I used a simple Express health endpoint bound to localhost, with Nginx forwarding API requests through a reverse proxy. I configured a DNS A record, enabled HTTPS using Certbot and Let's Encrypt, and managed the backend with systemd. During testing I resolved an API routing issue and a duplicate Node process on port 5000. I verified the website, JSON response, HTTPS redirection and simulated certificate renewal.

## 12. References

- Internship brief: *Host a Website Using Nginx* (provided project PDF).
- [Nginx documentation](https://nginx.org/en/docs/)
- [Vite documentation](https://vite.dev/guide/)
- [Express documentation](https://expressjs.com/)
- [Certbot documentation](https://eff-certbot.readthedocs.io/)
- [AWS EC2 documentation](https://docs.aws.amazon.com/ec2/)

**Author:** Rakesh Perala | DevOps Internship Project INT-P01
