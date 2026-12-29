# Phase 2 - React Portfolio Development

[Return to README](../README.md)

## What and why

React renders the portfolio UI. Vite provides a development server and creates optimized static production assets. The portfolio includes Home, About, Skills, Projects and Contact. Responsive CSS was implemented; mobile validation remains open.

```mermaid
flowchart LR
    A[React JSX and CSS] --> B[Vite build]
    B --> C[dist/index.html and hashed assets]
    C --> D[Nginx document root]
```

## Implementation

Scaffolded the application with `npm create vite@latest . -- --template react` inside the existing frontend directory. Selected Oxlint. Replaced the starter interface with the portfolio.

```bash
cd ~/internship-projects/host-website-using-nginx/frontend
npm ci
npm run lint
npm run build
tree dist
npm audit
```

- React 19.3.1; Vite 8.4.6.
- Initial build succeeded; audit reported zero known findings at the time.
- Oxlint initially warned about calling `new Date()` during render. Replacing the dynamic year with a stable value removed the warning.
- Preview tested over SSH forwarding with Vite bound to loopback; production hosting uses Nginx, not Vite.

For a temporary preview, run `npm run preview -- --host 127.0.0.1 --port 4173` on EC2. From Windows PowerShell, use the verified replacement key to forward local port 4173:

```powershell
ssh -i "$HOME\.ssh\internship_ec2_ed25519" -N -L 4173:127.0.0.1:4173 ubuntu@SERVER_PUBLIC_IP
```

Visit http://127.0.0.1:4173 locally. Replace SERVER_PUBLIC_IP with the actual address. Do not open 4173 in the security group.

![Portfolio homepage](../screenshots/website-domain.png)
