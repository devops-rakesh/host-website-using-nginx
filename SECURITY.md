# Security Policy

## Project Information

| Parameter | Details |
|---|---|
| Project | Host a Website Using Nginx |
| Project ID | INT-P01 |
| Maintainer | Rakesh Perala |
| Cloud Provider | AWS |
| Security Policy Version | 1.0 |
| Last Updated | December 29, 2026 |

## 1. Security Objectives

This project follows practical security principles
appropriate for a single-server educational
web application deployment.

The objectives are:

- Protect authentication credentials.
- Restrict unnecessary network access.
- Maintain updated system packages.
- Protect application configuration.
- Prevent accidental secret disclosure.
- Enable encrypted website communication.
- Document security verification results.

## 2. Security Architecture

The following diagram represents the target
security architecture.

```mermaid
flowchart TD
    A["Administrator"]
    U["Website Visitor"]
    SG["AWS Security Group"]
    FW["Linux Host Firewall"]
    SSH["SSH Service"]
    N["Nginx HTTP / HTTPS"]
    R["React Static Website"]
    B["Express API - Loopback"]

    A -->|"Restricted SSH"| SG
    U -->|"HTTP / HTTPS"| SG
    SG --> FW
    FW --> SSH
    FW --> N
    N --> R
    N --> B
```

The complete architecture will be validated
during subsequent implementation phases.

## 3. Implemented Security Controls

| Control | Status |
|---|---|
| EC2 public-key authentication | Verified |
| Dedicated GitHub Ed25519 key | Verified |
| GitHub SSH authentication | Verified |
| SSH agent identity loading | Verified |
| Git ignore configuration | Implemented |
| Linux package update operation | Verified |
| System reboot verification | Verified |
| IMDSv2 requirement | Verified |

## 4. Pending Security Controls

| Control | Status |
|---|---|
| SSH private key passphrase confirmation | Pending |
| SSH agent expiration confirmation | Pending |
| Git commit email privacy | Pending confirmation |
| EC2 security group review | Pending |
| EBS encryption verification | Pending |
| Linux firewall configuration | Planned |
| Backend loopback binding | Planned |
| HTTPS configuration | Planned |
| TLS certificate renewal testing | Planned |
| Application dependency scanning | Planned |
| Public repository security review | Pending |

## 5. Network Security Policy

The intended network access policy is:

| Port | Service | Intended Access |
|---|---|---|
| 22 | SSH | Trusted administrator IP |
| 80 | HTTP | Public |
| 443 | HTTPS | Public |
| 5000 | Express API | Loopback only |
| 5173 | Vite development server | Not publicly exposed |

These rules represent the target configuration
and must not be treated as verified current rules.

## 6. Credential Management

The following information must never be
committed to this repository:

- AWS access keys and secret access keys.
- AWS session tokens.
- SSH private keys.
- GitHub personal access tokens.
- Application passwords.
- Production environment secrets.
- TLS private keys.
- Authentication cookies.

Separate authentication credentials are used
for EC2 administration and GitHub access.

Account-level GitHub SSH keys should be
revoked when they are no longer required.

Repository-scoped deploy keys may be considered
when narrower repository access is appropriate.

## 7. SSH Security

Recommended SSH practices:

- Use public-key authentication.
- Protect private keys with a strong passphrase.
- Restrict private key file permissions.
- Verify remote server host fingerprints.
- Avoid unnecessary root SSH access.
- Restrict inbound SSH access.
- Revoke unused authentication keys.

Private key contents must never appear
in screenshots, videos or documentation.

## 8. Application Security

During application development:

- Validate application inputs.
- Avoid exposing internal error details.
- Keep dependencies updated.
- Review dependency vulnerabilities.
- Avoid hardcoded credentials.
- Do not expose backend ports unnecessarily.
- Use HTTPS for public communication.

## 9. Dependency Security

Node.js dependencies will be reviewed using:

```bash
npm audit
```

Production dependency findings may also
be reviewed using:

```bash
npm audit --omit=dev
```

Audit findings must be evaluated before
applying dependency upgrades.

Do not blindly execute forced dependency
upgrades without compatibility testing.

## 10. Public Repository Security

Before publishing any changes:

1. Review the repository file list.
2. Review staged changes.
3. Check for sensitive configuration.
4. Review screenshots and terminal outputs.
5. Verify Git author email privacy.
6. Confirm that private keys are excluded.
7. Remove unnecessary infrastructure identifiers.
8. Confirm that published materials may be shared.

A gitignore file is not a complete
secret detection mechanism.

## 11. Screenshot and Video Security

Review all public demonstration materials
for accidental disclosure of:

- AWS account identifiers.
- Private keys.
- Passwords and passphrases.
- Personal email addresses.
- Access tokens.
- Authentication QR codes.
- Browser session information.
- Unnecessary live infrastructure identifiers.

Only reviewed screenshots should be
added to the public repository.

## 12. Vulnerability Reporting

If a security issue is identified:

- Do not publish credentials in a public issue.
- Do not exploit the deployed environment.
- Document the affected component.
- Provide safe reproduction information.
- Contact the maintainer privately where possible.

Use GitHub private vulnerability reporting
if it has been enabled for this repository.

Maintainer profile:

https://github.com/devops-rakesh

## 13. Credential Exposure Response

If a credential is accidentally exposed:

1. Revoke or rotate the affected credential.
2. Review relevant access and activity logs.
3. Remove the credential from repository content.
4. Review Git history for previous exposure.
5. Validate replacement credentials.
6. Document the incident and recovery.

Deleting a secret from the latest commit
does not remove it from previous Git history.

## 14. Security Limitations

This project is an educational single-server
implementation.

It does not claim:

- Formal security certification.
- Complete vulnerability coverage.
- Enterprise-grade availability.
- Regulatory compliance.
- Production penetration testing.

Security controls will be documented based
on actual implementation and verification.

---

**Maintainer:** Rakesh Perala

[Return to Master README](README.md)
