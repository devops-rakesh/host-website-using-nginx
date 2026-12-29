# Contribution Guidelines

## Host a Website Using Nginx

This repository is maintained as a practical DevOps
learning and professional portfolio project.

## 1. Contribution Objectives

- Improve technical accuracy.
- Improve documentation quality.
- Maintain application functionality.
- Improve deployment reproducibility.
- Follow secure development practices.

## 2. Project Scope

- AWS EC2 and Ubuntu Linux.
- React and Vite.
- Node.js and Express.
- Nginx web server.
- Git and GitHub.
- DNS and HTTPS.
- Application testing and troubleshooting.

## 3. Contribution Workflow

```mermaid
flowchart TD
    A["Identify Improvement"]
    B["Create Feature Branch"]
    C["Implement Changes"]
    D["Test Changes"]
    E["Security Review"]
    F["Commit Changes"]
    G["Push Branch"]
    H["Create Pull Request"]
    I["Maintainer Review"]
    J["Merge Approved Changes"]

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I --> J
```

## 4. Clone the Repository

External contributors should fork the repository
before submitting changes.

```bash
git clone https://github.com/devops-rakesh/host-website-using-nginx.git
cd host-website-using-nginx
```

## 5. Branch Naming Convention

| Branch Type | Example |
|---|---|
| Main | main |
| Feature | feature/react-portfolio |
| Bug Fix | fix/nginx-routing |
| Documentation | docs/environment-setup |
| Security | security/firewall-review |
| Maintenance | chore/update-dependencies |

## 6. Commit Message Convention

Use meaningful commit messages.

Format:

```text
type(scope): short description
```

Examples:

```text
docs(readme): add project architecture
docs(phase1): document environment preparation
feat(frontend): implement portfolio website
feat(backend): add health API
fix(nginx): correct reverse proxy routing
security(firewall): restrict backend access
test(deployment): verify website response
```

## 7. Documentation Standards

Every implementation should include:

- What is being implemented.
- Why it is required.
- When it is used.
- How it works.
- Commands and actual outputs.
- Architecture diagrams.
- Troubleshooting observations.
- Security considerations.

Never fabricate implementation results.

## 8. Code Quality

- Use meaningful variable names.
- Maintain readable source code.
- Avoid unnecessary dependencies.
- Follow the project directory structure.
- Avoid hardcoded credentials.
- Include appropriate error handling.

## 9. Testing Requirements

Once the respective components are implemented,
verify application builds and configuration.

Frontend verification:

```bash
npm ci
npm run build
```

Nginx verification:

```bash
sudo nginx -t
```

Run commands from the appropriate environment
and application directory.

## 10. Security Requirements

Follow the project security policy in SECURITY.md.

Never commit private keys, passwords,
access tokens or application secrets.

Review staged changes:

```bash
git status
git diff --cached
```

## 11. Pull Request Guidelines

Include:

- Clear change description.
- Reason for the change.
- Testing performed.
- Verification evidence.
- Known limitations.

## 12. Screenshot Guidelines

- Use descriptive filenames.
- Maintain readable screenshots.
- Remove sensitive information.
- Store reviewed evidence in screenshots/.

## 13. Licensing and Publication

A project license has not yet been selected.

Public repository visibility does not grant
unrestricted permission to reuse its contents.

Third-party and internship materials must only
be published with appropriate permission.

## 14. Maintainer

Rakesh Perala

GitHub: https://github.com/devops-rakesh

---

[Return to Master README](README.md)
