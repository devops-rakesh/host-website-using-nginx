# Changelog

All notable project changes will be documented
in this file.

## [Unreleased]

### Planned

- React portfolio development.
- Vite production build.
- Nginx installation and configuration.
- Linux firewall configuration.
- Static website deployment.
- Express backend API.
- Reverse proxy configuration.
- Domain and DNS configuration.
- HTTPS certificate installation.
- Application testing.
- Final internship PDF report.
- YouTube demonstration.

## [0.1.0] - Draft - 2026-12-29

### Phase 1 - Environment Preparation

This milestone represents the verified local
environment preparation.

No Git release or version tag has been created.

### Added

- AWS EC2 t3.medium instance.
- Ubuntu 24.04 LTS environment.
- Dedicated project workspace.
- Professional repository structure.
- Master README documentation.
- Detailed Phase 1 documentation.
- Security policy.
- Contribution guidelines.
- Git ignore configuration.

### Installed and Verified

| Component | Version |
|---|---|
| Ubuntu | 24.04.5 LTS |
| Linux Kernel | 7.0.0-1021-aws |
| Git | 2.43.0 |
| curl | 8.5.0 |
| wget | 1.21.4 |
| unzip | 6.00 |
| nano | 7.2 |
| tree | 2.1.1 |
| Node.js | v26.15.1 |
| npm | 11.21.3 |

### Configured

- Local Git repository.
- Main branch.
- Git author information.
- Dedicated GitHub Ed25519 key.
- SSH agent.
- GitHub SSH connection alias.
- Remote repository origin.

### Fixed

- Recovered temporary SSH connectivity loss.
- Corrected invalid GitHub remote URL.
- Corrected Git command spelling error.
- Corrected shell exit status verification.
- Continued using SSH after HTTPS
  password authentication failed.

### Troubleshooting Incidents

| Incident | Description | Status |
|---|---|---|
| INT-P01-INC-001 | Temporary SSH disconnection | Recovered |
| INT-P01-INC-002 | Incorrect GitHub remote URL | Resolved |

### Verification Results

| Verification | Result |
|---|---|
| EC2 SSH connectivity | Passed |
| Ubuntu environment | Passed |
| Package update operation | Passed |
| Reboot requirement | Cleared |
| Node.js runtime | Passed |
| GitHub SSH authentication | Passed |
| Remote read connectivity | Passed |
| Failed systemd units | 0 |
| Root filesystem usage | 9% |
| Available memory | 3.2 GiB |

### Documentation Checkpoint

| Document | Lines | Sections | Mermaid Blocks |
|---|---:|---:|---:|
| README.md | 950 | 25 | 7 |
| Phase 1 documentation | 2413 | 28 | 14 |
| SECURITY.md | 257 | 14 | 1 |

The Phase 1 document includes 25 interview
questions and answers.

### Security

- Separated EC2 and GitHub authentication.
- Created credential exclusion patterns.
- Excluded sensitive infrastructure information.
- Documented intended network access policies.

### Pending

- Git ignore hardening verification.
- Security group review.
- EBS encryption verification.
- Git author email privacy confirmation.
- Screenshot security review.
- Initial Git commit and push.
- GitHub Markdown and Mermaid rendering.

## Proposed Versioning Strategy

| Version | Milestone |
|---|---|
| 0.1.0 | Environment preparation |
| 0.2.0 | React development |
| 0.3.0 | Nginx configuration |
| 0.4.0 | Website deployment |
| 0.5.0 | Reverse proxy |
| 0.6.0 | DNS and HTTPS |
| 1.0.0 | Final project completion |

Version numbers are proposed milestones,
not published releases.

---

**Maintainer:** Rakesh Perala

[Return to Master README](README.md)
