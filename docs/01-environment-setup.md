# Phase 1 — AWS EC2 and Linux Environment Preparation

## Host a Website Using Nginx

| Parameter | Details |
|---|---|
| Project ID | INT-P01 |
| Phase | 01 |
| Author | Rakesh Perala |
| Implementation Date | December 29, 2026 |
| Cloud Provider | AWS |
| Region | ap-southeast-2 |
| Instance Name | dev-ec2-web-01 |
| Status | Technical implementation verified |

[Return to Master README](../README.md)

---

## Table of Contents

1. Phase Introduction
2. Objectives
3. Infrastructure Architecture
4. EC2 Instance Configuration
5. SSH Connectivity
6. Linux Baseline Verification
7. Linux Package Management
8. System Update and Upgrade
9. System Reboot Verification
10. Basic Utilities Installation
11. Understanding Linux Package Versions
12. Node.js and npm Installation
13. Node.js Runtime Verification
14. Project Workspace Preparation
15. Git Repository Initialization
16. Git Ignore Configuration
17. Git Author Configuration
18. GitHub SSH Authentication
19. Remote Repository Configuration
20. Troubleshooting Incidents
21. Final Environment Verification
22. Security Practices
23. Implementation Evidence
24. Interview Questions and Answers
25. Acceptance Criteria
26. Learning Outcomes
27. Phase Conclusion
28. References

---

## 1. Phase Introduction

Environment preparation is the foundation of
application development and deployment.

Before developing or deploying an application,
a DevOps engineer must verify that the underlying
infrastructure, operating system, development
tools and source control mechanisms are ready.

In this phase, an Ubuntu EC2 instance was
provisioned on AWS and configured as the
development and deployment environment.

The implementation follows a single-server
architecture appropriate for this internship project.

---

## 2. Objectives

- Provision an AWS EC2 instance.
- Establish secure SSH connectivity.
- Verify operating system and kernel information.
- Analyze CPU, memory and disk resources.
- Update Linux package information.
- Upgrade installed packages when required.
- Verify system health after reboot.
- Install essential development utilities.
- Install and verify Node.js and npm.
- Create a structured project workspace.
- Initialize a local Git repository.
- Configure Git author information.
- Establish GitHub SSH authentication.
- Verify remote repository connectivity.
- Document actual implementation results.

---

## 3. Infrastructure Architecture

```mermaid
flowchart LR
    A["Administrator Laptop"]
    M["MobaXterm SSH Client"]

    subgraph AWS["AWS Cloud - Sydney"]
        SG["EC2 Security Group"]

        subgraph EC2["dev-ec2-web-01"]
            OS["Ubuntu 24.04 LTS"]
            T["Git, Node.js, npm"]
            W["Project Workspace"]
            G["Local Git Repository"]
        end
    end

    H["GitHub Repository"]

    A --> M
    M -->|"SSH TCP 22"| SG
    SG --> OS
    OS --> T
    T --> W
    W --> G
    G -->|"SSH Authentication"| H
```

### Architecture Explanation

The administrator connects to the AWS EC2
instance using an SSH client.

The EC2 instance provides the Linux environment
required for application development and deployment.

Git manages local source code and documentation.

GitHub provides remote repository hosting.

The EC2 security group controls network access.
Its exact inbound rules require separate verification.

---

## 4. EC2 Instance Configuration

### Actual Infrastructure

| Parameter | Configuration |
|---|---|
| Instance Name | dev-ec2-web-01 |
| Instance Type | t3.medium |
| Region | Sydney |
| Region Code | ap-southeast-2 |
| vCPU | 2 |
| Nominal Memory | 4 GiB |
| Operating System | Ubuntu 24.04 LTS |
| CPU Architecture | x86_64 |
| Instance State | Running during verification |
| Public IPv4 | Auto-assigned |
| Elastic IP | Not configured |
| IMDSv2 | Required |

### Why EC2?

Amazon EC2 provides virtual computing resources
that can be provisioned and managed on demand.

For this project, EC2 provides:

- A remotely accessible Linux server.
- Compute resources for frontend builds.
- Storage for application source code.
- An environment for Nginx hosting.
- An environment for the planned Express API.

### Why t3.medium?

The instance provides two virtual CPUs and
4 GiB of nominal memory.

This configuration provides a reasonable
starting environment for the planned application.

Actual application performance and resource
requirements will be evaluated after deployment.

### Scope Limitations

This project does not require:

- Kubernetes.
- Docker.
- Load balancers.
- NAT gateways.
- Managed databases.
- Terraform.
- Jenkins pipelines.

These technologies are outside the current
internship project implementation scope.

---

## 5. SSH Connectivity

### What is SSH?

SSH stands for Secure Shell.

It provides encrypted communication between
a client and a remote server.

SSH is commonly used for:

- Remote server administration.
- File transfers.
- Application deployment.
- Troubleshooting.
- Git repository authentication.

### Connection Syntax

```bash
ssh -i /path/to/ec2-key.pem ubuntu@EC2_PUBLIC_IP
```

The command above is a reference example.

The actual EC2 connection was established
using MobaXterm and public-key authentication.

### SSH Authentication Flow

```mermaid
sequenceDiagram
    participant C as SSH Client
    participant S as EC2 SSH Server
    participant A as Authorized Keys

    C->>S: Establish SSH connection
    S-->>C: Present server host key
    Note over C: Verify server identity
    C->>S: Request public key authentication
    S->>A: Check authorized public key
    C->>S: Prove possession of private key
    S-->>C: Authentication successful
    S-->>C: Open remote shell
```

The private key is not transmitted to the server.

The server verifies cryptographic proof that
the client possesses the corresponding private key.

### Authentication Files

| File | Responsibility |
|---|---|
| EC2 private key | Client authentication credential |
| ~/.ssh/authorized_keys | Public keys permitted to authenticate |
| ~/.ssh/known_hosts | Previously trusted server host keys |
| ~/.ssh/config | SSH client connection configuration |

The EC2 private key and live connection
identifiers are excluded from public documentation.

---

## 6. Linux Baseline Verification

Baseline verification establishes the initial
condition of a server before making changes.

### 6.1 Hostname

```bash
hostname
```

The command displays the operating system hostname.

The observed hostname was generated from the
instance private IPv4 address.

The actual hostname is omitted from this
public document to minimize infrastructure exposure.

The EC2 Name tag and Linux hostname are
different configuration attributes.

### 6.2 Current User

```bash
whoami
```

Actual output:

```text
ubuntu
```

This confirms that the SSH session is running
under the Ubuntu operating system user.

The user can execute authorized administrative
operations using sudo.

### 6.3 Operating System

```bash
cat /etc/os-release
```

Selected actual output:

```text
PRETTY_NAME="Ubuntu 24.04.5 LTS"
VERSION_ID="24.04"
ID=ubuntu
ID_LIKE=debian
```

The operating system information is stored in
the os-release file.

LTS stands for Long Term Support.

### 6.4 Kernel Version

```bash
uname -r
```

Actual output:

```text
7.0.0-1021-aws
```

The Linux kernel manages:

- CPU scheduling.
- Memory allocation.
- Processes.
- Networking.
- Filesystems.
- Hardware communication.

The aws suffix identifies the AWS-oriented
kernel package variant.

### 6.5 CPU Verification

```bash
nproc
```

Actual output:

```text
2
```

The command reports processing units available
to the current process.

The observed result matches the two vCPU
configuration of the EC2 instance.

### 6.6 Memory Verification

```bash
free -h
```

Initial actual observations:

| Metric | Result |
|---|---|
| Total Memory | 3.7 GiB |
| Used Memory | 542 MiB |
| Free Memory | 2.7 GiB |
| Shared Memory | 2.7 MiB |
| Buffer and Cache | 771 MiB |
| Available Memory | 3.2 GiB |
| Swap | 0 B |

### Understanding Memory Metrics

| Column | Meaning |
|---|---|
| total | OS-visible memory |
| used | Memory reported as used |
| free | Currently unused memory |
| shared | Primarily shared and tmpfs memory |
| buff/cache | Filesystem buffers and caches |
| available | Estimated memory available for new applications |

Available memory is generally more useful than
free memory when evaluating application capacity.

Linux uses available memory for caching and
can reclaim portions of that cache when needed.

```mermaid
flowchart TD
    R["Physical Memory"]
    U["Application and Kernel Usage"]
    F["Unused Memory"]
    C["Buffers and Cache"]
    A["Estimated Available Memory"]

    R --> U
    R --> F
    R --> C
    F -.-> A
    C -.->|"Reclaimable Portion"| A
```

The instance had no configured swap during
verification.

No swap configuration was added during this phase.

### 6.7 Disk Verification

```bash
df -h
```

Selected initial output:

```text
Filesystem  Size  Used  Avail  Use%  Mounted on
/dev/root    29G  2.3G    26G    8%  /
```

### Command Explanation

- df: Display filesystem space usage.
- -h: Display human-readable values.

| Column | Meaning |
|---|---|
| Filesystem | Filesystem device |
| Size | Total filesystem capacity |
| Used | Consumed filesystem space |
| Avail | Available filesystem space |
| Use% | Percentage of space used |
| Mounted on | Filesystem mount location |

The root filesystem had sufficient free
space for the planned development work.

The filesystem capacity does not independently
confirm the underlying EBS volume type,
provisioned size or encryption status.

### 6.8 Network Verification

```bash
ip -br addr
```

The command displays network interfaces
and their assigned IP addresses.

Observed interfaces:

| Interface | Purpose |
|---|---|
| lo | Local loopback interface |
| ens5 | Primary network interface |

The primary network interface was UP.

The actual private and public IPv4 addresses
are excluded from this public document.

### Public and Private IP Communication

```mermaid
flowchart LR
    U["Internet Client"]
    P["EC2 Public IPv4"]
    N["AWS Network Address Mapping"]
    E["EC2 Private IPv4"]
    I["Linux Network Interface"]

    U --> P --> N --> E --> I
```

An EC2 public IPv4 address can be mapped
by AWS to the instance private IPv4 address.

The public IPv4 address therefore does not
normally appear directly in the Linux
network interface configuration.

### 6.9 System Uptime

```bash
uptime
```

Initial observations:

```text
up 4 min
2 users
load average: 0.50, 0.30, 0.13
```

Load averages represent system demand over
approximately 1, 5 and 15 minutes.

Linux load average includes runnable tasks
and tasks in uninterruptible sleep.

It is not the same as CPU utilization percentage.

### 6.10 Init System

```bash
ps -p 1 -o comm=
```

Actual output:

```text
systemd
```

PID 1 is the initial userspace process.

On this Ubuntu server, systemd is responsible
for service management and system initialization.

Later phases will use systemd to manage
application services.

---

## 7. Linux Package Management

Ubuntu uses APT and dpkg for package management.

### APT Responsibilities

APT provides higher-level package management:

- Repository communication.
- Package metadata retrieval.
- Dependency resolution.
- Package downloading.
- Installation and upgrades.

### dpkg Responsibilities

dpkg performs lower-level Debian package operations:

- Package unpacking.
- Package configuration.
- Installed package database management.
- Package removal.

### Package Installation Architecture

```mermaid
flowchart TD
    A["Administrator"]
    B["APT Command"]
    C["Configured Package Repositories"]
    D["Package Metadata and Signature Verification"]
    E["Dependency Resolution"]
    F["Package Download"]
    G["dpkg"]
    H["Installed Files"]
    I["Package Database"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    G --> I
```

APT validates signed repository metadata and
package integrity using configured trust information.

This helps protect the package supply chain,
but does not guarantee that all installed
software is free from vulnerabilities.

---

## 8. System Update and Upgrade

### Step 1: Refresh Package Information

```bash
sudo apt update
```

Selected actual output:

```text
Hit:1 Ubuntu noble InRelease
Hit:2 Ubuntu noble-updates InRelease
Hit:3 Ubuntu noble-backports InRelease
Hit:4 Ubuntu noble-security InRelease

Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
All packages are up to date.
```

Repository URLs have been shortened for readability.

### Repository Types

| Repository | Responsibility |
|---|---|
| noble | Base Ubuntu release packages |
| noble-updates | Stable release updates |
| noble-backports | Selected newer package versions |
| noble-security | Security updates |

### Understanding Hit

Hit indicates that APT did not need to retrieve
a changed copy of the corresponding repository
metadata during this operation.

### Step 2: Upgrade Installed Packages

```bash
sudo apt upgrade -y
```

Actual output:

```text
0 upgraded, 0 newly installed,
0 to remove and 0 not upgraded.
```

The output confirms that no package upgrades
were required by this operation.

### Difference Between Update and Upgrade

| Command | Responsibility |
|---|---|
| apt update | Refresh available package information |
| apt upgrade | Upgrade installed packages when possible |

Running apt update does not itself upgrade
installed software.

### Step 3: Check Reboot Requirement

```bash
if [ -f /var/run/reboot-required ]; then
    cat /var/run/reboot-required
else
    echo "No reboot required"
fi
```

Actual output:

```text
*** System restart required ***
```

A reboot requirement existed even though
the latest upgrade operation installed no packages.

The flag may have originated from earlier
system provisioning or package operations.

The exact package responsible for the flag
was not established.

---

## 9. System Reboot Verification

### Reboot Command

```bash
sudo reboot
```

Rebooting restarts the operating system.

The active SSH connection is expected to close.

After the instance became available, the
administrator reconnected using MobaXterm.

### Post-Reboot Verification

```bash
uname -r
uptime
who -b
systemctl --failed --no-pager
free -h
df -h /
```

### Actual Results

| Parameter | Result |
|---|---|
| Running Kernel | 7.0.0-1021-aws |
| Last Boot | 2026-12-29 07:13 |
| Uptime | Approximately 1 minute |
| Reboot Requirement | No reboot required |
| Failed systemd Units | 0 |
| Available Memory | 3.3 GiB |
| Root Filesystem Usage | 8% |

### Reboot Lifecycle

```mermaid
flowchart TD
    A["Reboot Required"]
    B["Execute sudo reboot"]
    C["SSH Session Disconnects"]
    D["Operating System Restarts"]
    E["systemd Initializes Services"]
    F["Reconnect Using SSH"]
    G["Verify Kernel and Uptime"]
    H["Check Failed Services"]
    I["Environment Ready"]

    A --> B --> C --> D --> E --> F --> G --> H --> I
```

The running kernel version remained unchanged.

This means the reboot did not result in an
observed kernel version change.

Zero failed systemd units does not guarantee
that every application is healthy.

Application-specific health checks are still
required after deployment.

### Why --no-pager?

The option prevents systemctl from opening
an interactive output pager.

This is useful for:

- Automation scripts.
- CI/CD jobs.
- Log collection.
- Copying terminal evidence.

---

## 10. Basic Utilities Installation

### Installation Command

```bash
sudo apt install git curl wget unzip nano -y
```

### Command Breakdown

| Component | Purpose |
|---|---|
| sudo | Execute with authorized elevated privileges |
| apt | Package management interface |
| install | Install requested packages |
| -y | Automatically answer yes to confirmation prompts |

### Utility Responsibilities

| Utility | Responsibility |
|---|---|
| Git | Source code version control |
| curl | URL-based data transfer and API testing |
| wget | Network file downloads |
| unzip | ZIP archive extraction |
| nano | Terminal text editing |
| tree | Directory structure visualization |

### Actual Installation Result

Git, curl, wget and nano were already installed.

The unzip package was newly installed.

Observed installation information:

| Parameter | Result |
|---|---|
| Package | unzip |
| Download Size | 174 kB |
| Additional Disk Usage | 384 kB |
| Architecture | amd64 |

The tree utility was installed separately.

```bash
sudo apt install tree -y
```

### Version Verification

```bash
git --version
curl --version
wget --version
unzip -v
nano --version
tree --version
```

### Actual Versions

| Utility | Version |
|---|---|
| Git | 2.43.0 |
| curl | 8.5.0 |
| wget | 1.21.4 |
| unzip | 6.00 |
| nano | 7.2 |
| tree | 2.1.1 |

### Executable Path Verification

```bash
command -v git curl wget unzip nano
```

Actual output:

```text
/usr/bin/git
/usr/bin/curl
/usr/bin/wget
/usr/bin/unzip
/usr/bin/nano
```

The executable programs are available under
the /usr/bin directory.

### Understanding PATH

PATH is an environment variable containing
directories searched for executable commands.

```mermaid
flowchart LR
    A["User Executes git"]
    B["Shell Command Resolution"]
    C["Search PATH Directories"]
    D["Find /usr/bin/git"]
    E["Execute Git"]

    A --> B --> C --> D --> E
```

### Installation Idempotency

The installation command was executed again.

The second execution reported:

```text
0 upgraded, 0 newly installed,
0 to remove and 0 not upgraded.
```

APT recognized that the requested packages
were already installed at the selected versions.

This demonstrates repeatable package installation
behavior under unchanged repository conditions.

---

## 11. Understanding Linux Package Versions

### Package Database Verification

```bash
dpkg -l git curl wget unzip nano
```

Selected actual results:

| Status | Package | Package Version |
|---|---|---|
| ii | git | 1:2.43.0-1ubuntu7.5 |
| ii | curl | 8.5.0-2ubuntu10.18 |
| ii | wget | 1.21.4-1ubuntu4.6 |
| ii | unzip | 6.0-28ubuntu4.1 |
| ii | nano | 7.2-2ubuntu0.2 |

The ii status indicates that a package is
selected for installation and is installed.

### Debian Package Version Format

Example:

```text
1:2.43.0-1ubuntu7.5
```

| Component | Meaning |
|---|---|
| 1: | Epoch |
| 2.43.0 | Upstream software version |
| 1ubuntu7.5 | Distribution package revision |

Distribution maintainers can backport security
fixes without changing the upstream version.

An older-looking upstream version is therefore
not sufficient evidence of a vulnerability.

Security status must be checked against the
distribution security advisories.

---

## 12. Node.js and npm Installation

### What is Node.js?

Node.js is a JavaScript runtime that allows
JavaScript to execute outside a web browser.

This project requires Node.js for:

- React development.
- Vite production builds.
- JavaScript tooling.
- The planned Express backend API.

### What is npm?

npm is a package management tool used to:

- Install JavaScript dependencies.
- Manage package versions.
- Execute application scripts.
- Maintain dependency lockfiles.

### Pre-Installation Verification

```bash
command -v node
command -v npm
```

Node.js and npm were not available before
the installation process.

### NodeSource Installation Method

The NodeSource LTS repository setup script
was downloaded before execution.

```bash
curl -fsSL \
https://deb.nodesource.com/setup_lts.x \
-o /tmp/nodesource_setup.sh
```

### curl Option Explanation

| Option | Responsibility |
|---|---|
| -f | Fail on HTTP error responses |
| -s | Suppress progress output |
| -S | Display errors when silent mode is enabled |
| -L | Follow HTTP redirects |
| -o | Save output to the specified file |

### Review the Script

```bash
less /tmp/nodesource_setup.sh
```

The script was opened for inspection before
execution with elevated privileges.

Downloading and inspecting a script provides
an opportunity to review its contents.

It does not independently prove that the
script is safe or authentic.

### Configure the Repository

```bash
sudo bash /tmp/nodesource_setup.sh
```

The script configured the NodeSource repository
and installed required prerequisites.

Observed repository:

```text
https://deb.nodesource.com/node_26.x
nodistro/main amd64
```

### Install Node.js

```bash
sudo apt install nodejs -y
```

Observed installation information:

| Parameter | Result |
|---|---|
| Package | nodejs |
| Package Version | 26.15.1-1nodesource1 |
| Additional Dependency | libatomic1 |
| Download Size | 43.6 MB |
| Additional Disk Usage | 294 MB |

### Node.js Installation Architecture

```mermaid
flowchart TD
    A["Ubuntu EC2"]
    B["Download NodeSource Setup Script"]
    C["Inspect Script"]
    D["Configure Repository"]
    E["APT Package Resolution"]
    F["Download Node.js and Dependencies"]
    G["Install Using dpkg"]
    H["Verify Node.js and npm"]

    A --> B --> C --> D --> E --> F --> G --> H
```

### Implementation Decision

Instead of piping a remote script directly
into a privileged shell, the script was
downloaded and opened for inspection first.

The underlying NodeSource installation
method remained the same.

---

## 13. Node.js Runtime Verification

### Version Verification

```bash
node --version
npm --version
```

Actual output:

```text
v26.15.1
11.21.3
```

### Executable Verification

```bash
command -v node npm
```

Actual output:

```text
/usr/bin/node
/usr/bin/npm
```

### Package Verification

```bash
dpkg -l nodejs
```

Selected actual result:

```text
ii nodejs 26.15.1-1nodesource1 amd64
```

### Repository Policy Verification

```bash
apt-cache policy nodejs
```

Observed information:

| Parameter | Result |
|---|---|
| Installed Version | 26.15.1-1nodesource1 |
| Candidate Version | 26.15.1-1nodesource1 |
| Selected Source | NodeSource |
| Ubuntu Repository Version | 18.19.1+dfsg-6ubuntu5 |

APT uses repository metadata, package priorities
and version selection rules to determine the
installation candidate.

### JavaScript Execution Test

```bash
node -e "console.log('Node.js is working successfully')"
```

Actual output:

```text
Node.js is working successfully
```

The -e option executes JavaScript supplied
directly as a command-line argument.

### Runtime Platform Verification

```bash
node -p "process.platform"
node -p "process.arch"
node -p "process.release.lts"
```

Actual output:

```text
linux
x64
Lithium
```

The -p option evaluates a JavaScript expression
and prints its result.

The installed runtime reported its platform,
architecture and LTS release name.

React and Vite compatibility will be verified
during application development.

### Node.js Development Workflow

```mermaid
flowchart LR
    A["Application Source Code"]
    B["package.json"]
    C["npm"]
    D["Installed Dependencies"]
    E["Node.js Runtime"]
    F["Development or Build Scripts"]

    A --> B --> C --> D
    D --> E --> F
```

---

## 14. Project Workspace Preparation

A dedicated workspace was created to organize
the internship project files.

### Workspace Location

```text
/home/ubuntu/internship-projects/host-website-using-nginx
```

### Directory Creation Reference

```bash
mkdir -p ~/internship-projects/host-website-using-nginx

cd ~/internship-projects/host-website-using-nginx

mkdir -p frontend backend nginx docs screenshots reports
```

### Directory Responsibilities

| Directory | Purpose |
|---|---|
| frontend | React application |
| backend | Express application |
| nginx | Web server configuration |
| docs | Technical documentation |
| screenshots | Reviewed evidence |
| reports | Project reports |

### Why .gitkeep?

Git tracks files rather than empty directories.

A .gitkeep placeholder allows an otherwise
empty directory to appear in the repository.

.gitkeep is a naming convention, not a
special built-in Git feature.

### Directory Verification

```bash
tree -a -I '.git|node_modules'
```

Actual structure at the initial checkpoint:

```text
.
├── .gitignore
├── CHANGELOG.md
├── CONTRIBUTING.md
├── README.md
├── SECURITY.md
├── backend
│   └── .gitkeep
├── docs
│   ├── 01-environment-setup.md
│   ├── 02-react-development.md
│   ├── 03-nginx-configuration.md
│   ├── 04-website-deployment.md
│   ├── 05-reverse-proxy.md
│   ├── 06-dns-and-https.md
│   └── 07-testing-and-troubleshooting.md
├── frontend
│   └── .gitkeep
├── nginx
│   └── nginx-portfolio.conf
├── reports
│   └── .gitkeep
└── screenshots
    └── .gitkeep

7 directories, 17 files
```

---

## 15. Git Repository Initialization

### What is Git?

Git is a distributed version control system.

It tracks changes to files and maintains
project development history.

### What is GitHub?

GitHub provides remote Git repository hosting,
collaboration and project management capabilities.

Git and GitHub are different technologies.

Git can operate locally without GitHub.

### Initialize the Repository

```bash
git init -b main
```

Actual result:

```text
Initialized empty Git repository in
/home/ubuntu/internship-projects/host-website-using-nginx/.git/
```

### Verify Repository Root

```bash
git rev-parse --show-toplevel
```

Actual output:

```text
/home/ubuntu/internship-projects/host-website-using-nginx
```

### Verify Branch

```bash
git branch --show-current
```

Actual output:

```text
main
```

### Verify Git Status

```bash
git status
```

Initial result:

```text
On branch main

No commits yet
```

### Git Internal Structure

| Component | Responsibility |
|---|---|
| .git/HEAD | Reference to the current branch or commit |
| .git/config | Repository-specific configuration |
| .git/objects | Git object storage |
| .git/refs | References such as branches and tags |
| .git/hooks | Event-triggered scripts |
| .git/info/exclude | Local repository ignore patterns |

### Git Object Verification

```bash
git count-objects -v
```

The initial object storage was empty.

No commits had been created.

### Git Workflow

```mermaid
flowchart LR
    W["Working Directory"]
    S["Staging Area"]
    L["Local Repository"]
    R["Remote Repository"]

    W -->|"git add"| S
    S -->|"git commit"| L
    L -->|"git push"| R
    R -->|"git fetch"| L
```

The staging area allows developers to select
which changes belong to the next commit.

---

## 16. Git Ignore Configuration

A .gitignore file was created to exclude
unnecessary files and sensitive credentials.

### Existing Ignore Rules

```gitignore
node_modules/
dist/
build/

.env
.env.*
!.env.example

*.log
npm-debug.log*

*.pem
*.key
*.p12
*.pfx
*.ppk
id_rsa
id_ed25519

.vscode/
.idea/

.DS_Store
Thumbs.db

*.tmp
*.swp
```

### Why Ignore node_modules?

The directory contains installed dependencies.

Dependencies can normally be reproduced using
package.json and the committed package lockfile.

Committing node_modules unnecessarily increases
repository size.

### Why Ignore Build Artifacts?

Production builds can normally be regenerated
from source code and locked dependencies.

The generated dist directory will be deployed
to Nginx during the website deployment phase.

### Important Security Limitation

.gitignore does not remove files that are
already tracked by Git.

It also does not guarantee that every secret
will be detected.

Manual review and secret scanning remain
important before publishing a repository.

---

## 17. Git Author Configuration

### Configuration Commands

```bash
git config --global user.name "Rakesh Perala"

git config --global user.email "YOUR_VERIFIED_EMAIL"

git config --global init.defaultBranch main
```

The email value is intentionally redacted.

Use an email associated with the GitHub
account or a GitHub-provided noreply address.

### Verification

```bash
git config --list
```

Observed configuration:

```text
user.name=Rakesh Perala
user.email=[REDACTED]
init.defaultbranch=main
core.repositoryformatversion=0
core.filemode=true
core.bare=false
core.logallrefupdates=true
```

### Git Configuration Levels

```mermaid
flowchart TD
    S["System Configuration"]
    G["Global User Configuration"]
    L["Local Repository Configuration"]
    E["Effective Configuration"]

    S --> G --> L --> E
```

Repository-local configuration normally
overrides global and system configuration
for the same setting.

### Git Author Identity vs Authentication

Git author information identifies the
author recorded in a commit.

It does not authenticate the user to GitHub.

SSH keys or supported HTTPS credentials
provide remote authentication.

---

## 18. GitHub SSH Authentication

### Why Use a Dedicated SSH Key?

A dedicated key separates GitHub authentication
from EC2 login authentication.

It also allows independent credential revocation.

### Authentication Architecture

```mermaid
flowchart LR
    A["Administrator Laptop"]
    B["EC2 SSH Authentication"]
    C["Ubuntu EC2"]
    D["Dedicated GitHub Private Key"]
    E["SSH Agent"]
    F["GitHub SSH Service"]
    G["Registered Public Key"]

    A --> B --> C
    C --> D --> E
    E -->|"Cryptographic Authentication"| F
    G --> F
```

### Generate the SSH Key

```bash
ssh-keygen -t ed25519 \
-C "internship-projects-github" \
-f ~/.ssh/id_ed25519_github_internship
```

### Generated Files

| File | Purpose |
|---|---|
| id_ed25519_github_internship | Private key |
| id_ed25519_github_internship.pub | Public key |

The private key must remain confidential.

### SSH File Permissions

```bash
chmod 700 ~/.ssh

chmod 600 ~/.ssh/id_ed25519_github_internship

chmod 644 ~/.ssh/id_ed25519_github_internship.pub
```

### Permission Explanation

| Mode | Owner | Group | Others |
|---|---|---|---|
| 700 | Read, write, execute | None | None |
| 600 | Read, write | None | None |
| 644 | Read, write | Read | Read |

### SSH Agent Configuration

```bash
eval "$(ssh-agent -s)"

ssh-add -t 8h ~/.ssh/id_ed25519_github_internship

ssh-add -l
```

The SSH agent manages loaded authentication
keys and performs signing operations.

The -t 8h option requests an eight-hour
lifetime for the loaded identity.

The agent identity was successfully listed
during verification.

Its fingerprint is omitted from this document.

### Register Public Key

The public key was registered with the
GitHub account for authentication.

Reference:

https://github.com/settings/keys

### SSH Client Configuration

```sshconfig
Host github-internship
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_github_internship
    IdentitiesOnly yes
```

### Configuration Explanation

| Directive | Purpose |
|---|---|
| Host | Defines a connection alias |
| HostName | Actual remote hostname |
| User | Remote SSH username |
| IdentityFile | Private key path |
| IdentitiesOnly | Restricts authentication to configured identities |

### Authentication Verification

```bash
ssh -T github-internship
```

Actual output:

```text
Hi devops-rakesh! You've successfully authenticated,
but GitHub does not provide shell access.
```

GitHub accepts SSH connections for supported
Git operations rather than general shell access.

This message confirms successful authentication.

GitHub may return exit status 1 for this
successful authentication test because it
does not provide interactive shell access.

---

## 19. Remote Repository Configuration

### What is a Git Remote?

A Git remote is a named reference to
another Git repository.

The conventional default remote name is origin.

### Correct Remote Configuration

```bash
git remote set-url origin \
git@github-internship:devops-rakesh/host-website-using-nginx.git
```

The set-url command was used because
the origin remote already existed.

### Verify Remote URL

```bash
git remote -v
```

Actual output:

```text
origin git@github-internship:devops-rakesh/host-website-using-nginx.git (fetch)
origin git@github-internship:devops-rakesh/host-website-using-nginx.git (push)
```

### Verify Remote Connectivity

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

### Exit Status Verification

```bash
git ls-remote origin
echo $?
```

Actual output:

```text
0
```

No branch or tag references were returned.

This is consistent with a newly created,
empty remote repository.

The successful command confirms remote
read connectivity.

Write access remains pending until the
initial Git push is verified.

---

## 20. Troubleshooting Incidents

### Incident Summary

| Incident ID | Description | Status |
|---|---|---|
| INT-P01-INC-001 | Temporary SSH disconnection | Recovered |
| INT-P01-INC-002 | Incorrect GitHub remote URL | Resolved |

### INT-P01-INC-001

#### Problem

The SSH session was temporarily disconnected.

Actual error:

```text
Network error: Software caused connection abort
```

#### Impact

The remote administration session was interrupted.

#### Recovery

- Reconnected using MobaXterm.
- Verified public-key authentication.
- Confirmed access to the EC2 environment.
- Continued the installation process.

#### Root Cause

The exact root cause was not established.

Possible causes include transient connectivity
problems, but no specific cause was confirmed.

#### Status

Connectivity recovered successfully.

### INT-P01-INC-002

#### Problem

GitHub remote connectivity failed.

Actual error:

```text
ERROR: Repository not found.
fatal: Could not read from remote repository.
```

#### Root Cause

The remote URL contained the literal placeholder:

```text
YOUR_GITHUB_USERNAME
```

The correct repository owner was:

```text
devops-rakesh
```

#### Diagnostic Procedure

```bash
ssh -T github-internship
git remote -v
```

SSH authentication succeeded.

The remote URL verification identified
the incorrect repository owner.

#### Corrective Action

```bash
git remote set-url origin \
git@github-internship:devops-rakesh/host-website-using-nginx.git
```

#### Recovery Validation

```bash
git ls-remote origin
echo $?
```

Actual output:

```text
0
```

#### Status

Resolved.

### Related Observation: HTTPS Authentication

An HTTPS clone operation was attempted.

Observed error:

```text
Password authentication is not supported
for Git operations.
```

GitHub does not support ordinary account
password authentication for HTTPS Git operations.

The project continued using the already
configured SSH authentication mechanism.

Cloning was unnecessary because the local
Git repository already existed.

### Related Observation: Git Command Typo

Incorrect command:

```bash
git congfig --list
```

Correct command:

```bash
git config --list
```

The error was caused by a spelling mistake.

### Related Observation: Exit Status Validation

An initial diagnostic sequence used:

```bash
git ls-remote origin
echo "Connectivity exit status"
echo $?
```

This sequence incorrectly reported the exit
status of the echo command instead of Git.

Correct sequence:

```bash
git ls-remote origin
echo $?
```

Alternatively:

```bash
if git ls-remote origin; then
    echo "PASS"
else
    echo "FAIL"
fi
```

### Git Connectivity Troubleshooting Flow

```mermaid
flowchart TD
    A["Git Operation Failed"]
    B["Verify SSH Authentication"]
    C{"Authentication Successful?"}
    D["Check SSH Key and Agent"]
    E["Verify Remote URL"]
    F{"URL Correct?"}
    G["Correct Remote URL"]
    H["Check Repository Existence and Access"]
    I["Run git ls-remote"]
    J{"Connectivity Successful?"}
    K["Document Resolution"]

    A --> B --> C
    C -->|No| D --> B
    C -->|Yes| E --> F
    F -->|No| G --> I
    F -->|Yes| H --> I
    I --> J
    J -->|No| B
    J -->|Yes| K
```

---

## 21. Final Environment Verification

Verification date: December 29, 2026.

### Project Location

```text
/home/ubuntu/internship-projects/host-website-using-nginx
```

### Git Branch

```text
main
```

### Software Versions

```text
Node.js: v26.15.1
npm: 11.21.3
Git: 2.43.0
```

### Root Filesystem

Actual output:

```text
Filesystem  Size  Used  Avail  Use%  Mounted on
/dev/root    29G  2.6G    26G    9%  /
```

### Memory Information

Actual observations:

| Metric | Result |
|---|---|
| Total Memory | 3.7 GiB |
| Used Memory | 521 MiB |
| Free Memory | 2.5 GiB |
| Shared Memory | 2.7 MiB |
| Buffer and Cache | 986 MiB |
| Available Memory | 3.2 GiB |
| Swap | 0 B |

### Resource Comparison

| Metric | Initial | Final |
|---|---|---|
| Root Disk Used | 2.3G | 2.6G |
| Root Disk Usage | 8% | 9% |
| Used Memory | 542 MiB | 521 MiB |
| Available Memory | 3.2 GiB | 3.2 GiB |

The increase in disk usage occurred during
environment preparation and software installation.

Memory measurements are point-in-time observations
and should not be interpreted as a permanent
performance improvement.

### Failed System Services

```bash
systemctl --failed --no-pager
```

Actual output:

```text
0 loaded units listed.
```

### GitHub Connectivity

Actual output:

```text
PASS: Remote repository accessible
```

### Master README Verification

| Parameter | Actual Result |
|---|---|
| File Size | 23 KB |
| Total Lines | 950 |
| Main Sections | 25 |
| Mermaid Diagram Blocks | 7 |
| Beginning and End Verification | Passed |
| Mermaid Rendering | Pending |
| Full Content Review | Pending |

---

## 22. Security Practices

### Verified Controls

- Public-key-based EC2 access.
- Dedicated GitHub Ed25519 key.
- Successful GitHub SSH authentication.
- SSH agent identity loaded.
- Git ignore configuration created.
- Linux update and reboot verification.
- IMDSv2 required on the EC2 instance.

### Security Configuration Requiring Review

- SSH private key passphrase protection.
- SSH agent identity expiration.
- Final Git author email privacy.
- GitHub repository visibility.
- GitHub account key access scope.
- EC2 security group inbound rules.
- EBS encryption.
- Complete repository secret review.

### Planned Network Policy

| Port | Purpose | Intended Access |
|---|---|---|
| 22 | SSH | Trusted administrator IP |
| 80 | HTTP | Public |
| 443 | HTTPS | Public |
| 5000 | Express API | Loopback only |
| 5173 | Vite development | Not publicly exposed |

These are target rules, not verified
current firewall settings.

### Public Documentation Policy

The following information must not be
published unintentionally:

- Private SSH keys.
- AWS credentials.
- GitHub tokens.
- Passwords.
- Personal email addresses.
- AWS account identifiers.
- Unreviewed screenshots and recordings.

Live infrastructure identifiers and IP
addresses should be omitted when unnecessary.

---

## 23. Implementation Evidence

### Screenshot Evidence Index

| Evidence ID | Suggested Filename | Status |
|---|---|---|
| E01 | 01-ec2-instance-provisioning.png | Review pending |
| E02 | 02-ssh-connectivity.png | Capture or review pending |
| E03 | 03-linux-baseline.png | Capture or review pending |
| E04 | 04-system-update.png | Capture or review pending |
| E05 | 05-post-reboot-verification.png | Capture or review pending |
| E06 | 06-utilities-verification.png | Capture or review pending |
| E07 | 07-nodejs-verification.png | Capture or review pending |
| E08 | 08-project-structure.png | Capture or review pending |
| E09 | 09-github-authentication.png | Capture or review pending |
| E10 | 10-github-connectivity.png | Capture or review pending |
| E11 | 11-readme-verification.png | Capture or review pending |

The evidence filenames are proposed names.

Screenshots will be added only after
capture and sensitive information review.

---

## 24. Interview Questions and Answers

### Q1. What is Amazon EC2?

Amazon EC2 is an AWS compute service that
provides virtual servers on demand.

It allows users to select compute resources,
operating systems, storage and networking.

### Q2. Why did you select Ubuntu?

Ubuntu provides a widely used Linux
environment with APT package management
and support for Nginx, Git and Node.js.

### Q3. What is the difference between an EC2 Name tag and hostname?

The Name tag is AWS resource metadata.

The hostname is an operating system
configuration used to identify the host.

Changing one does not automatically change
the other.

### Q4. What is the difference between apt update and apt upgrade?

apt update refreshes repository package
information.

apt upgrade upgrades installed packages
when applicable.

### Q5. Why do you execute free -h?

I use free -h to inspect memory usage,
available memory and swap information.

Available memory helps me evaluate whether
the server has capacity for new workloads.

### Q6. What is the difference between free and available memory?

Free memory is currently unused memory.

Available memory estimates how much memory
can be allocated to new applications without
requiring swapping.

It includes reclaimable memory.

### Q7. How do you verify disk usage?

I execute df -h to inspect mounted
filesystem capacity and utilization.

I use df -h / when I specifically need
the root filesystem information.

### Q8. What is systemd?

systemd is a system initialization and
service management system.

It manages service startup, shutdown,
dependencies and lifecycle operations.

### Q9. Why do you use systemctl --failed?

It lists systemd units that are currently
in the failed state.

It is useful for initial system health
verification and troubleshooting.

### Q10. Why do you use --no-pager?

It disables interactive paging of output.

This is useful for scripts, automation
and terminal evidence collection.

### Q11. What is the difference between APT and dpkg?

APT manages repositories, dependency
resolution and package downloads.

dpkg performs lower-level Debian package
installation and configuration operations.

### Q12. What is Node.js?

Node.js is a JavaScript runtime used to
execute JavaScript outside the browser.

It is used for frontend tooling and
backend application development.

### Q13. What is npm?

npm is a JavaScript package management tool.

It installs dependencies and executes
scripts defined in package.json.

### Q14. What is the difference between Git and GitHub?

Git is a distributed version control system.

GitHub is a platform that hosts Git
repositories and provides collaboration tools.

### Q15. What is the purpose of git init?

git init initializes a local Git repository.

It creates the internal .git directory
required for version control.

### Q16. What is the purpose of .gitignore?

.gitignore defines patterns for untracked
files that Git should normally ignore.

It does not automatically remove files
that are already tracked.

### Q17. Why do you use SSH authentication for GitHub?

SSH provides cryptographic authentication
without entering an account password for
every Git operation.

The private key must remain confidential.

### Q18. What is an SSH agent?

An SSH agent manages loaded authentication
identities and performs cryptographic
signing operations when requested.

### Q19. How do you troubleshoot Repository not found?

First, I verify SSH authentication.

Next, I check the remote URL, repository
owner, repository existence and access.

After correcting the issue, I validate
connectivity using git ls-remote origin.

### Q20. What is the difference between git remote add and set-url?

git remote add creates a named remote.

git remote set-url changes the URL of
an existing remote.

### Q21. What does git ls-remote do?

It queries references from a remote Git
repository without cloning the repository.

A successful command confirms that the
remote can be queried.

It does not independently prove write access.

### Q22. What does exit code 0 mean in Linux?

Exit code 0 conventionally indicates
successful command execution.

A nonzero exit status indicates a failure
or another command-specific condition.

### Q23. Why should you check $? immediately?

The shell variable $? contains the status
of the most recently executed command.

Executing another command can overwrite
the status that you intended to inspect.

### Q24. Why does an EC2 public IP not appear in ip addr?

AWS can map a public IPv4 address to
the private IPv4 address of the instance.

The operating system normally sees the
private address assigned to its interface.

### Q25. How did you verify that your environment was ready?

I verified the operating system, CPU,
memory, disk capacity, system services,
development tool versions, JavaScript
runtime execution and GitHub connectivity.

Application-specific validation will be
performed during later deployment phases.

---

## 25. Acceptance Criteria

| Acceptance Criterion | Result |
|---|---|
| EC2 instance provisioned | Passed |
| SSH connectivity established | Passed |
| Ubuntu version verified | Passed |
| CPU and memory verified | Passed |
| Root filesystem verified | Passed |
| Package metadata updated | Passed |
| Package upgrade operation completed | Passed |
| Reboot requirement cleared | Passed |
| Failed systemd units checked | Passed |
| Essential utilities installed | Passed |
| Node.js installed | Passed |
| npm verified | Passed |
| JavaScript execution tested | Passed |
| Project workspace created | Passed |
| Local Git repository initialized | Passed |
| Git author configured | Passed |
| GitHub SSH authentication | Passed |
| Remote repository connectivity | Passed |
| Master README created | Passed |
| Security group verification | Pending |
| EBS encryption verification | Pending |
| Public repository security review | Pending |
| Initial Git commit | Pending |
| GitHub write access | Pending |

Phase closure requires completion of the
remaining documentation and publication checks.

---

## 26. Learning Outcomes

This phase demonstrates practical understanding of:

- AWS virtual server provisioning.
- Secure remote Linux administration.
- Linux operating system verification.
- CPU, memory and filesystem analysis.
- APT and dpkg package management.
- System reboot validation.
- Node.js runtime installation.
- JavaScript package management.
- Git repository initialization.
- GitHub SSH authentication.
- Git remote configuration.
- Command exit status verification.
- Evidence-based troubleshooting.
- Professional technical documentation.

### Implementation Methodology

```mermaid
flowchart LR
    A["Understand"]
    B["Implement"]
    C["Collect Evidence"]
    D["Verify"]
    E["Troubleshoot"]
    F["Document"]

    A --> B --> C --> D --> E --> F
```

---

## 27. Phase Conclusion

The AWS EC2 instance, Ubuntu environment,
development utilities, Node.js runtime,
local Git repository and GitHub remote
connectivity have been successfully verified.

Two operational incidents were documented
using observed errors and recovery evidence.

The master project README has been created
with 25 main sections and seven Mermaid
diagram blocks.

The technical environment is ready for
React application development.

Final security verification, documentation
review and the initial Git push remain pending.

### Next Phase

[Phase 2 - React Development](02-react-development.md)

---

## 28. References

- AWS EC2: https://docs.aws.amazon.com/ec2/
- Ubuntu: https://documentation.ubuntu.com/
- Node.js: https://nodejs.org/
- npm: https://docs.npmjs.com/
- NodeSource: https://github.com/nodesource/distributions
- Git: https://git-scm.com/doc
- GitHub: https://docs.github.com/
- OpenSSH: https://www.openssh.com/
- systemd: https://systemd.io/
- Mermaid: https://mermaid.js.org/

---

**Project:** INT-P01 - Host a Website Using Nginx

**Author:** Rakesh Perala

**Repository:** https://github.com/devops-rakesh/host-website-using-nginx

[Return to Master README](../README.md)
