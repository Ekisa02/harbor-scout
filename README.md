# Harbor Scout

An ethics-first, scope-aware automated pentesting orchestrator built with TypeScript and Next.js/Node.js for safe scanning, enrichment, and reporting.

Important: Harbor Scout is designed exclusively for authorized security testing with explicit written consent. It enforces allowlists, rate limits, and a dry-run mode by default. Do not use this software without permission.

Overview
- Scope-aware scanning: Operates only on an explicit allowlist and optional denylist.
- Safety by default: Dry-run and safe-mode on by default; consent statement required to run live scans.
- Lightweight recon: Safe TCP port checks and minimal banner grabs with strict limits.
- Enrichment: Optional CVE enrichment via NVD links based on simple service heuristics.
- Reporting: Structured JSON report generation and a web dashboard for viewing.
- Extensible: Modular architecture to add new, safe capabilities.

Ethics and Legal
- You must have explicit written authorization from the asset owner.
- Harbor Scout intentionally avoids exploit delivery, brute force, credential guessing, or evasion techniques.
- The software refuses to run live scans unless a consent statement is configured.

Architecture
- Next.js App (UI + API): app/ with route handlers for scope validation, scan kickoff, and report retrieval.
- Core Library (Scanner + Guards): src/lib/core with Scope validation, Scanner orchestration, RateLimiter, PortScanner, BannerGrabber, and Storage.
- Utilities: src/lib/utils for env, validation, and logging.
- CLI: src/cli/harborscout.ts enables terminal-based operation with the same safety constraints.

Data Flow
- UI or CLI submits a ScanRequest with an allowlist and authorization statement.
- Scope Validator enforces allowlist presence, safe-mode constraints, and optional DRY_RUN.
- Scanner orchestrates safe port checks and optional banner grabs, throttled by RateLimiter.
- NVD Enricher adds references to CVE search pages for identified services (no exploit code).
- Report is persisted to .data/reports and available via API or CLI output.

Safety Defaults
- DRY_RUN=1 by default: no network connections are made; results are simulated.
- AUTHORIZATION_REQUIRED=1 by default: live scans require AUTHORIZATION_STATEMENT and AUTHORIZED_SIGNER.
- SAFE_MODE=1 by default: strict validation and conservative timeouts/limits.

Getting Started
1) Prerequisites
- Node.js >= 20
- pnpm or npm

2) Install
- git clone <this-repo>
- cd harbor-scout
- cp .env.example .env.local (for Next) and/or .env (for CLI)
- pnpm install (or npm install)

3) Run the Web App
- pnpm dev
- Visit http://localhost:3000

4) Run the CLI (dry-run by default)
- pnpm cli -- --scope ./examples/scope.json

Configure Environment
- .env.example includes safe defaults. To enable live scans, you must:
  - Set DRY_RUN=0
  - Set AUTHORIZATION_REQUIRED=1
  - Provide AUTHORIZATION_STATEMENT and AUTHORIZED_SIGNER

Usage
- Web Dashboard
  - Define allowlist and optional excluded hosts.
  - Configure safe ports and concurrency.
  - Start a scan and download the resulting report.

- CLI
  - pnpm cli -- --scope ./examples/scope.json
  - Optional flags: --out ./report.json

Report Structure
- metadata: time, scope, dryRun
- hosts: each with ports and optional banners
- enrichment: CVE reference URLs (links only)
- disclaimer: ethics and legal notice

Testing
- pnpm test

Directory Structure
- app/ ... Next.js app and API routes
- src/lib/core ... scanner, scope, rate limiter, storage
- src/lib/utils ... env, logger, validation
- src/cli ... CLI interface
- tests ... Jest unit tests
- .data ... persisted reports (git-ignored)

Extending Safely
- New modules must respect allowlists, DRY_RUN, and rate-limiting.
- Avoid exploits, brute force, or evasion. Emphasize detection and reporting.

Security & Privacy
- Store reports locally under .data by default. Secure this path.
- Avoid scanning sensitive networks without explicit authorization.

License
- MIT
