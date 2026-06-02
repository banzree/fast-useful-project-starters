# Fast Useful Project Starters

Ten small, useful projects you can build on, demo, and publish quickly. Each folder contains a working Node.js CLI with no third-party dependencies.

## Projects

1. `readme-generator` - scan a repo and draft a useful README.
2. `commit-message-helper` - turn `git diff` text into Conventional Commit suggestions.
3. `task-inbox` - local task capture, tags, and daily plan.
4. `screenshot-checklist` - convert image metadata into a QA checklist starter.
5. `repo-health-dashboard` - score a local repo for maintainability signals.
6. `tiny-api-mock-server` - run a mock JSON API from a config file.
7. `meeting-notes-cleaner` - extract decisions and action items from messy notes.
8. `portfolio-page-generator` - generate a static portfolio page from repo metadata.
9. `bug-report-formatter` - turn rough bug notes into a structured report.
10. `local-file-organizer` - sort files with a dry-run mode.

## Quick Start

```powershell
node projects/readme-generator/main.js .
node projects/task-inbox/main.js add "Ship the repo" --tag github
node projects/tiny-api-mock-server/main.js projects/tiny-api-mock-server/example-api.json --port 8080
```

Each project has its own README with examples.

## Check Everything

```powershell
node scripts/smoke-test.js
```

## Publishing Idea

You can publish this repo as a collection, or split any folder into a standalone repository. The fastest path is to pick one project, polish the README, add screenshots or a short GIF, and ship it.
