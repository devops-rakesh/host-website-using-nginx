# Host a Website Using Nginx on AWS EC2

## End-to-End DevOps Portfolio Project

![Project](https://img.shields.io/badge/Project-INT--P01-blue)
![Status](https://img.shields.io/badge/Status-In%20Progress-orange)
![AWS](https://img.shields.io/badge/Cloud-AWS-FF9900)
![Ubuntu](https://img.shields.io/badge/Ubuntu-24.04%20LTS-E95420)
![Nginx](https://img.shields.io/badge/Web%20Server-Nginx-009639)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933)
![GitHub](https://img.shields.io/badge/Version%20Control-GitHub-181717)

> A practical DevOps project demonstrating the development,
> deployment, configuration, security and troubleshooting of
> a React portfolio website using Nginx on AWS EC2.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Abstract](#2-project-abstract)
3. [Problem Statement](#3-problem-statement)
4. [Project Objectives](#4-project-objectives)
5. [Business Use Case](#5-business-use-case)
6. [Technology Stack](#6-technology-stack)
7. [System Requirements](#7-system-requirements)
8. [High-Level Architecture](#8-high-level-architecture)
9. [Application Request Flow](#9-application-request-flow)
10. [AWS Infrastructure](#10-aws-infrastructure)
11. [Repository Structure](#11-repository-structure)
12. [Implementation Roadmap](#12-implementation-roadmap)
13. [Environment Verification](#13-environment-verification)
14. [Security Practices](#14-security-practices)
15. [Testing Strategy](#15-testing-strategy)
16. [Troubleshooting](#16-troubleshooting)
17. [Implementation Evidence](#17-implementation-evidence)
18. [Cost Management](#18-cost-management)
19. [Skills Demonstrated](#19-skills-demonstrated)
20. [Learning Outcomes](#20-learning-outcomes)
21. [YouTube Demonstration](#21-youtube-demonstration)
22. [Future Enhancements](#22-future-enhancements)
23. [Project Status](#23-project-status)
24. [Author](#24-author)
25. [References](#25-references)

---

## 1. Project Overview

| Parameter | Details |
|---|---|
| Project ID | INT-P01 |
| Project Name | Host a Website Using Nginx |
| Category | DevOps and Cloud Computing |
| Cloud Provider | Amazon Web Services |
| AWS Region | ap-southeast-2 (Sydney) |
| Operating System | Ubuntu 24.04 LTS |
| Web Server | Nginx |
| Frontend | React |
| Backend | Node.js and Express |
| Version Control | Git and GitHub |
| Project Start Date | December 29, 2026 |
| Project Status | In Progress |
| Author | Rakesh Perala |

This project demonstrates the practical implementation of
a web application deployment lifecycle using AWS EC2,
Linux, Nginx, React, Node.js and GitHub.

The project is developed incrementally with actual
implementation evidence, technical documentation,
verification results and troubleshooting records.

---

## 2. Project Abstract

Modern web applications require reliable hosting,
efficient request handling, secure communication
and maintainable deployment processes.

This project aims to implement a React portfolio
website hosted on an Ubuntu-based AWS EC2 instance
using Nginx as the web server.

The planned implementation includes static website
hosting, reverse proxy configuration, a Node.js
Express API, custom domain configuration, HTTPS,
logging and application troubleshooting.

The project also demonstrates Linux administration,
Git version control, SSH authentication and
cloud infrastructure management.

---

## 3. Problem Statement

Developing a web application is only one part of
delivering a functional software solution.

Applications must also be:

- Hosted on an accessible server.
- Configured with an appropriate web server.
- Protected using network security controls.
- Accessible through a domain name.
- Secured using HTTPS.
- Monitored and maintained.
- Documented for reproducibility.

This project addresses these requirements through
a practical AWS EC2 and Nginx deployment.

---

## 4. Project Objectives

- Provision an Ubuntu EC2 instance.
- Establish secure SSH connectivity.
- Prepare the Linux environment.
- Install and verify development utilities.
- Configure Git and GitHub authentication.
- Develop a React portfolio website.
- Generate a production-ready frontend build.
- Install and configure Nginx.
- Deploy static website content.
- Implement a Node.js Express API.
- Configure Nginx as a reverse proxy.
- Configure a custom domain and DNS records.
- Enable HTTPS using TLS certificates.
- Perform functional and connectivity testing.
- Analyze application and web server logs.
- Document implementation and troubleshooting.

---

## 5. Business Use Case

The architecture implemented in this project can
serve as a foundation for hosting:

- Personal portfolio websites.
- Small business websites.
- Educational websites.
- Product landing pages.
- Company information portals.
- Lightweight web applications.
- Frontend applications with backend APIs.

This is a single-server learning implementation,
not a highly available production architecture.

---

## 6. Technology Stack

| Technology | Responsibility | Status |
|---|---|---|
| AWS EC2 | Cloud compute infrastructure | Verified |
| Ubuntu | Linux operating system | Verified |
| SSH | Secure remote administration | Verified |
| MobaXterm | Remote SSH client | Verified |
| Git | Distributed version control | Verified |
| GitHub | Remote source code repository | Connectivity verified |
| Node.js | JavaScript runtime | Verified |
| npm | JavaScript package management | Verified |
| React | Frontend application | Planned |
| Vite | Frontend development and build tool | Planned |
| Express | Backend REST API | Planned |
| Nginx | Static hosting and reverse proxy | Planned |
| UFW | Linux host firewall | Planned |
| DNS | Domain name resolution | Planned |
| Certbot | TLS certificate management | Planned |
| systemd | Persistent backend service management | Planned |

---

## 7. System Requirements

### Implemented Infrastructure

| Resource | Configuration |
|---|---|
| Instance Name | dev-ec2-web-01 |
| Instance Type | t3.medium |
| Region | ap-southeast-2 |
| CPU | 2 vCPU |
| Instance Memory | 4 GiB nominal |
| OS-visible Memory | 3.7 GiB |
| Root Filesystem | 29 GB |
| Architecture | x86_64 |
| Operating System | Ubuntu 24.04.5 LTS |
| Kernel | 7.0.0-1021-aws |
| Init System | systemd |

### Software Versions

| Software | Verified Version |
|---|---|
| Node.js | v26.15.1 |
| npm | 11.21.3 |
| Git | 2.43.0 |
| curl | 8.5.0 |
| wget | 1.21.4 |
| unzip | 6.00 |
| nano | 7.2 |
| tree | 2.1.1 |

Additional application dependencies will be
documented during their respective implementation
phases.

---

## 8. High-Level Architecture

### Target Application Architecture

The following diagram represents the planned
application architecture.

```mermaid
flowchart TD
    U["Website Visitor"]
    DNS["Domain Name / DNS"]

    subgraph AWS["AWS Cloud - Sydney Region"]
        SG["EC2 Security Group"]

        subgraph EC2["Ubuntu EC2 Instance"]
            FW["Linux Host Firewall"]
            N["Nginx Web Server"]
            R["React Production Build"]
            B["Node.js Express API"]
            S["systemd Service"]
        end
    end

    U -->|"Domain Lookup"| DNS
    DNS -.->|"Returns Public IP"| U
    U -->|"HTTP / HTTPS"| SG
    SG --> FW
    FW --> N
    N -->|"Static Website"| R
    N -->|"/api/ Requests"| B
    S -.->|"Manages Backend"| B
```

### Architecture Responsibilities

| Component | Responsibility |
|---|---|
| DNS | Resolves domain names to public IP addresses |
| Security Group | Controls instance-level network access |
| UFW | Controls host-level network access |
| Nginx | Serves static files and proxies API requests |
| React | Provides the user interface |
| Express | Handles backend API requests |
| systemd | Manages the backend application service |

---

## 9. Application Request Flow

### Static Website Request

```mermaid
sequenceDiagram
    participant U as User Browser
    participant D as DNS
    participant N as Nginx
    participant F as React Static Files

    U->>D: Resolve domain name
    D-->>U: Return server public IP
    U->>N: HTTPS GET /
    N->>F: Read index.html and assets
    F-->>N: Static website content
    N-->>U: HTTP 200 response
```

### Backend API Request

```mermaid
sequenceDiagram
    participant U as User Browser
    participant N as Nginx
    participant B as Express API

    U->>N: GET /api/health
    N->>B: Forward request to localhost:5000
    B-->>N: JSON health response
    N-->>U: HTTP 200 response
```

Both request flows represent the target deployment
and will be validated after implementation.

---

## 10. AWS Infrastructure

### Verified Administration and GitHub Integration

```mermaid
flowchart LR
    A["Administrator Laptop"]
    M["MobaXterm"]

    subgraph AWS["AWS Cloud"]
        subgraph EC2["dev-ec2-web-01"]
            U["Ubuntu 24.04 LTS"]
            W["Project Workspace"]
            G["Local Git Repository"]
            S["SSH Agent"]
        end
    end

    H["GitHub Repository"]

    A --> M
    M -->|"SSH Port 22"| U
    U --> W
    W --> G
    G --> S
    S -->|"Ed25519 Authentication"| H
```

### Infrastructure Scope

The project uses a single AWS EC2 instance.

No additional load balancer, NAT gateway,
Kubernetes cluster or managed database is
required for the current project scope.

### Network Security Target

| Port | Protocol | Purpose | Intended Access |
|---|---|---|---|
| 22 | TCP | SSH administration | Trusted administrator IP |
| 80 | TCP | HTTP | Public |
| 443 | TCP | HTTPS | Public |
| 5000 | TCP | Backend API | Loopback only |
| 5173 | TCP | Vite development server | Not publicly exposed |

The table represents the intended security policy.
Actual security group and host firewall rules
will be verified during implementation.

---

## 11. Repository Structure

```text
host-website-using-nginx/
├── .gitignore
├── CHANGELOG.md
├── CONTRIBUTING.md
├── README.md
├── SECURITY.md
├── backend/
│   └── .gitkeep
├── docs/
│   ├── 01-environment-setup.md
│   ├── 02-react-development.md
│   ├── 03-nginx-configuration.md
│   ├── 04-website-deployment.md
│   ├── 05-reverse-proxy.md
│   ├── 06-dns-and-https.md
│   └── 07-testing-and-troubleshooting.md
├── frontend/
│   └── .gitkeep
├── nginx/
│   └── nginx-portfolio.conf
├── reports/
│   └── .gitkeep
└── screenshots/
    └── .gitkeep
```

### Repository Responsibilities

| Directory | Purpose |
|---|---|
| frontend | React application source code |
| backend | Node.js Express API source code |
| nginx | Nginx configuration files |
| docs | Phase-wise technical documentation |
| screenshots | Reviewed implementation evidence |
| reports | Reviewed project reports |

The repository structure will evolve as
application development progresses.

---

## 12. Implementation Roadmap

```mermaid
flowchart TD
    P1["Phase 1: Environment Preparation"]
    P2["Phase 2: React Development"]
    P3["Phase 3: Nginx Configuration"]
    P4["Phase 4: Website Deployment"]
    P5["Phase 5: Reverse Proxy"]
    P6["Phase 6: DNS and HTTPS"]
    P7["Phase 7: Testing and Documentation"]

    P1 --> P2 --> P3 --> P4 --> P5 --> P6 --> P7

    classDef current fill:#fff3cd,stroke:#b8860b,color:#000
    classDef pending fill:#f1f5f9,stroke:#64748b,color:#000

    class P1 current
    class P2,P3,P4,P5,P6,P7 pending
```

### Phase-wise Documentation

| Phase | Implementation | Status |
|---|---|---|
| 01 | [Environment Preparation](docs/01-environment-setup.md) | Finalization |
| 02 | [React Development](docs/02-react-development.md) | Pending |
| 03 | [Nginx Configuration](docs/03-nginx-configuration.md) | Pending |
| 04 | [Website Deployment](docs/04-website-deployment.md) | Pending |
| 05 | [Reverse Proxy](docs/05-reverse-proxy.md) | Pending |
| 06 | [DNS and HTTPS](docs/06-dns-and-https.md) | Pending |
| 07 | [Testing and Troubleshooting](docs/07-testing-and-troubleshooting.md) | Pending |

Documentation files for future phases are
currently placeholders.

---

## 13. Environment Verification

### Verification Date

December 29, 2026

### Node.js Verification

```bash
node --version
```

Actual output:

```text
v26.15.1
```

### npm Verification

```bash
npm --version
```

Actual output:

```text
11.21.3
```

### Git Verification

```bash
git --version
```

Actual output:

```text
git version 2.43.0
```

### JavaScript Runtime Test

```bash
node -e "console.log('Node.js is working successfully')"
```

Actual output:

```text
Node.js is working successfully
```

### Root Filesystem Verification

```bash
df -h /
```

Actual output:

```text
Filesystem  Size  Used  Avail  Use%  Mounted on
/dev/root    29G  2.6G    26G    9%  /
```

### Memory Verification

```bash
free -h
```

Observed values:

| Metric | Actual Result |
|---|---|
| Total Memory | 3.7 GiB |
| Used Memory | 521 MiB |
| Free Memory | 2.5 GiB |
| Buffer and Cache | 986 MiB |
| Available Memory | 3.2 GiB |
| Swap | 0 B |

These values represent a point-in-time
measurement before application deployment.

### Failed System Services

```bash
systemctl --failed --no-pager
```

Actual output:

```text
0 loaded units listed.
```

No failed systemd units were reported at
the time of verification.

### GitHub Connectivity

```bash
if git ls-remote origin; then
    echo "PASS: Remote repository accessible"
else
    echo "FAIL: Remote repository inaccessible"
fi
```

Actual output:

```text
PASS: Remote repository accessible
```

The test confirms remote read connectivity.
Write access will be verified during the
initial Git push.

---

## 14. Security Practices

### Implemented Controls

- Public-key-based EC2 SSH authentication.
- Dedicated Ed25519 key for GitHub authentication.
- Separate EC2 and GitHub authentication mechanisms.
- Passphrase-protected GitHub SSH key.
- Time-limited SSH agent key loading.
- Git ignore rules for sensitive files.
- System package update and reboot verification.
- Separation of source code and credentials.

### Planned Controls

- Restrict SSH access to trusted IP addresses.
- Verify AWS security group configuration.
- Verify EBS encryption status.
- Configure Linux host firewall.
- Restrict backend access to loopback.
- Enable HTTPS.
- Verify certificate renewal.
- Review application dependency vulnerabilities.
- Review public repository content before publishing.

### Public Repository Policy

The repository must not contain:

- AWS access keys.
- SSH private keys.
- GitHub access tokens.
- Passwords.
- Actual environment secrets.
- Unreviewed terminal recordings.
- Sensitive personal information.

Refer to [SECURITY.md](SECURITY.md) for the
project security policy.

---

## 15. Testing Strategy

| Test | Status |
|---|---|
| EC2 SSH connectivity | Passed |
| Ubuntu environment verification | Passed |
| System update verification | Passed |
| Basic utility verification | Passed |
| Node.js runtime verification | Passed |
| GitHub SSH authentication | Passed |
| GitHub remote connectivity | Passed |
| GitHub write access | Pending |
| React production build | Pending |
| Nginx configuration syntax | Pending |
| HTTP website response | Pending |
| SPA route handling | Pending |
| Backend health endpoint | Pending |
| Reverse proxy functionality | Pending |
| DNS resolution | Pending |
| HTTPS certificate validation | Pending |
| Certificate renewal test | Pending |
| Backend restart recovery | Pending |

All test results will be updated using
actual implementation evidence.

---

## 16. Troubleshooting

### Incident Summary

| Incident ID | Issue | Resolution | Status |
|---|---|---|---|
| INT-P01-INC-001 | Temporary SSH disconnection | Reconnected using MobaXterm | Recovered |
| INT-P01-INC-002 | GitHub repository not found | Corrected remote repository URL | Resolved |

### Incident 001: SSH Disconnection

Observed error:

```text
Network error: Software caused connection abort
```

Recovery:

- Reconnected to the EC2 instance.
- Verified successful public-key authentication.
- Continued environment preparation.

The exact root cause was not established.

### Incident 002: GitHub Repository Not Found

Observed error:

```text
ERROR: Repository not found.
fatal: Could not read from remote repository.
```

Root cause:

The remote URL contained an unreplaced
GitHub username placeholder.

Corrective action:

```bash
git remote set-url origin \
git@github-internship:devops-rakesh/host-website-using-nginx.git
```

Validation:

```bash
git ls-remote origin
echo $?
```

Actual exit status:

```text
0
```

### Troubleshooting Methodology

```mermaid
flowchart TD
    A["Identify Error"]
    B["Collect Actual Evidence"]
    C["Analyze Possible Causes"]
    D["Identify Root Cause"]
    E["Apply Corrective Action"]
    F["Verify Recovery"]
    G{"Issue Resolved?"}
    H["Document Incident"]

    A --> B --> C --> D --> E --> F --> G
    G -->|No| C
    G -->|Yes| H
```

Root causes will only be documented as
confirmed when supported by evidence.

---

## 17. Implementation Evidence

Screenshots will be maintained in the
[screenshots](screenshots/) directory.

### Planned Evidence Index

| Evidence | Description | Status |
|---|---|---|
| 01 | EC2 instance provisioning | Pending publication |
| 02 | SSH connectivity | Pending publication |
| 03 | Ubuntu environment verification | Pending publication |
| 04 | Node.js and npm verification | Pending publication |
| 05 | GitHub authentication | Pending publication |
| 06 | React application development | Pending |
| 07 | Nginx configuration | Pending |
| 08 | Website deployment | Pending |
| 09 | Backend API response | Pending |
| 10 | HTTPS website validation | Pending |

All screenshots will be reviewed for
sensitive information before publication.

---

## 18. Cost Management

This project uses a minimal single-server
AWS architecture.

Cost management practices include:

- Avoid unnecessary AWS services.
- Monitor EC2 running hours.
- Monitor EBS storage usage.
- Monitor public IPv4 charges.
- Review data transfer charges.
- Configure AWS billing alerts.
- Stop the instance when appropriate.
- Remove unused resources after project completion.

Actual AWS charges depend on region,
instance pricing, storage, network usage
and applicable account benefits.

Stopping an instance does not eliminate
all associated storage or IP-related charges.

---

## 19. Skills Demonstrated

### Verified Skills

- AWS EC2 provisioning.
- Linux environment preparation.
- SSH-based remote administration.
- Linux package management.
- System update and reboot verification.
- Node.js runtime installation.
- Git repository initialization.
- GitHub SSH authentication.
- Repository organization.
- Git connectivity troubleshooting.
- Technical documentation.

### Skills Planned for Later Phases

- React application development.
- Production frontend builds.
- Nginx static website hosting.
- Reverse proxy configuration.
- Linux firewall management.
- DNS configuration.
- TLS certificate management.
- Application logging.
- Web application troubleshooting.
- Deployment verification.

---

## 20. Learning Outcomes

This project is designed to develop practical
knowledge of the complete web application
deployment lifecycle.

The learning approach follows:

```mermaid
flowchart LR
    A["Understand"]
    B["Implement"]
    C["Verify"]
    D["Troubleshoot"]
    E["Document"]
    F["Demonstrate"]

    A --> B --> C --> D --> E --> F
```

Every implementation phase includes:

- Conceptual understanding.
- Technical implementation.
- Command explanations.
- Actual verification outputs.
- Troubleshooting observations.
- Security considerations.
- Documentation.

---

## 21. YouTube Demonstration

A public technical demonstration is planned
for this project.

| Episode | Topic | Status |
|---|---|---|
| 01 | AWS EC2 and Ubuntu Environment | Planned |
| 02 | React Portfolio Development | Planned |
| 03 | Nginx and Linux Firewall | Planned |
| 04 | React Website Deployment | Planned |
| 05 | Nginx Reverse Proxy and Express API | Planned |
| 06 | DNS and HTTPS | Planned |
| 07 | Testing and Troubleshooting | Planned |
| Full Project | End-to-End Deployment | Planned |

Video links will be added after publication.

---

## 22. Future Enhancements

Potential improvements beyond the current
internship project scope include:

- Automated CI/CD pipelines.
- Infrastructure as Code.
- Containerized application deployment.
- Centralized monitoring and logging.
- Automated security scanning.
- High availability architecture.
- Automated backup and recovery.

These are future possibilities and are not
claimed as implemented in this project.

---

## 23. Project Status

| Milestone | Status |
|---|---|
| AWS infrastructure provisioning | Completed |
| Linux environment preparation | Completed |
| Development tools installation | Completed |
| Local Git repository setup | Completed |
| GitHub authentication | Completed |
| Remote repository connectivity | Completed |
| Phase 1 documentation | In Progress |
| Initial Git commit and push | Pending |
| React application development | Pending |
| Nginx deployment | Pending |
| Reverse proxy implementation | Pending |
| Domain and HTTPS | Pending |
| Final testing | Pending |
| Final PDF report | Pending |
| YouTube demonstration | Pending |

### Latest Verified Checkpoint

December 29, 2026

The AWS EC2 environment, development tools,
local Git repository and GitHub remote
connectivity have been successfully verified.

Application development has not yet started.

---

## 24. Author

### Rakesh Perala

DevOps | AWS Cloud | Linux | Automation

GitHub:

https://github.com/devops-rakesh

### Project Repository

https://github.com/devops-rakesh/host-website-using-nginx

This repository documents a hands-on DevOps
learning and implementation project.

---

## 25. References

- [AWS EC2 Documentation](https://docs.aws.amazon.com/ec2/)
- [Ubuntu Documentation](https://documentation.ubuntu.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [Express Documentation](https://expressjs.com/)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Documentation](https://docs.github.com/)
- [Certbot Documentation](https://certbot.eff.org/)
- [Let's Encrypt](https://letsencrypt.org/)
- [Mermaid Documentation](https://mermaid.js.org/)

---

## Project Disclaimer

This project is intended for educational,
internship and professional portfolio purposes.

Implementation results are documented based
on actual verification. Planned features are
identified separately from completed features.

The current single-server implementation
does not claim enterprise-grade availability
or production security certification.

---

**Learn. Implement. Verify. Troubleshoot. Document. Demonstrate.**
