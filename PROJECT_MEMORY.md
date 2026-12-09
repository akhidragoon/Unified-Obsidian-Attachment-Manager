# PROJECT MEMORY — Unified Obsidian Attachment Manager

## 4.1 Project Identity

- **Plugin ID**: `unified-attachment-manager`
- **Plugin Name**: Unified Obsidian Attachment Manager
- **Version**: `0.1.0`
- **minAppVersion**: `1.0.0`
- **Description**: Download remote images, organize attachments, audit broken links, keep vault portable
- **Author**: khidragoon
- **License**: MIT
- **Desktop-only**: false
- **GitHub**: https://github.com/akhidragoon/Unified-Obsidian-Attachment-Manager
- **Working directory**: `/home/anonymous/Documents/Unified-Obsidian-Attachment-Manager`

**Tech stack**:
- TypeScript (strict), esbuild bundler, Vitest testing, ESLint with obsidianmd plugin
- Obsidian API (public APIs only, no Node/Electron)
- npm package manager

**Legacy/reference dirs**: None marked as legacy. Reference projects:
- Save as Local Images (MIT)
- Consistent Attachments and Links (MIT)
- Advanced Rename and Delete Handler (MIT)

## 4.2 Current State

**Git branch**: `001_branch-Obsidian-attachment-manager` (tracking `origin/001_branch-Obsidian-attachment-manager`)
**Recent commits**: 1b9f6da (dedupe shared utilities), cde25fc (extract command handlers), ed0ba35 (move settings tab)
**Modified/unstaged files**: None (working tree clean)

**Baseline build/test results** (verified 2026-12-09):
- `tsc -noEmit -skipLibCheck`: PASS (0 errors)
- `eslint .`: Warnings only (unused imports, `any` types) - no blocking errors
- `npm run build`: PASS (tsc + esbuild production)
- `npm run vitest run`: Not yet run (test files exist but not yet executed against new modules)

**Next precise task**: Complete Phase 2 (Core Path & Reference Engine) - implement reference scanner, safe markdown editor, and unit tests.

## 4.3 Bug Backlog

| Bug ID | Module | Problem | Severity | Status | Repair Order | Evidence |
|--------|--------|---------|----------|--------|--------------|----------|
| BUG-001 | commands/delete-empty-folders.ts | Unsafe `any` usage | Low | Pending | 3 | ESLint warning |
| BUG-002 | commands/find-duplicate-attachments.ts | `console.log` used | Low | Pending | 4 | ESLint error |
| BUG-003 | commands/review-unused-attachments.ts | `console.log` used | Low | Pending | 5 | ESLint error |
| BUG-004 | commands/localize-current-note.ts | Unsafe `any` argument | Low | Pending | 1 | ESLint error |
| BUG-005 | commands/localize-vault.ts | Unsafe `any` arguments | Low | Pending | 2 | ESLint errors |

## 4.4 Resolved Bugs (Permanent Record)

| Bug ID | Title | Root Cause | Fix Applied | Verification |
|--------|-------|------------|-------------|--------------|
| FIX-001 | Hardcoded `.obsidian` path | Used literal string `.obsidian/plugins` instead of `vault.configDir` | Changed to use `vault.configDir` | Build passes, TSC clean |
| FIX-002 | URL replacement used bare regex | Used simple `replace()` without proper escaping | Used per-syntax regex with `escapeForRegex` | Build passes |
| FIX-003 | Unused imports in settings | Unused `PluginSettingTab`, `Setting`, `EmptyFolderBehavior` imports | Removed unused imports | Build passes |
| FIX-004 | Reference scanner import path | Imported from wrong relative path | Fixed relative imports | Build passes |

## 4.5 Mandatory Rules (Top of File)

**ALWAYS FOLLOW THESE RULES:**

1. **Ask before changing existing functionality or UI behavior** — never assume approval. Prevents breaking working UI/flows the user relies on.
2. **Read the full file context before AND after editing.** Verify braces/blocks match, no orphaned tags, no duplicate methods, no lifecycle hooks outside class. Catches structural corruption from sloppy edits.
3. **Re-check for regressions.** Search the whole project for every usage of anything you touch. Ensure every caller still works. Changes in one file often break callers in another.
4. **Verify the build before declaring done.** Run your project's build/typecheck/test commands and confirm zero errors. Compilation passing is the minimum bar; runtime tests catch logic regressions.
5. **Never leave broken files.** If a change fails compilation, fix it immediately in the same turn; do not move on. Broken builds block the user and future agents.
6. **Never rewrite a file from scratch.** Make surgical edits to existing files. Rewriting loses existing methods, bindings, and behavior the template depends on.
7. **Never use object identity for collections whose items are replaced in place.** Use stable position tracking or stable IDs. Object-identity tracking causes UI to destroy/recreate rows when an item object is replaced.
8. **Document every bug found and fixed in project memory** with: root cause, fix, file:line, and verification evidence. Prevents re-introducing the same bug and gives future agents context.
9. **Keep project memory updated.** Before stopping, update the canonical tracker, verification evidence, and next precise task. Never mark VERIFIED without explicit evidence.
10. **No feature work without explicit ask.** Bug fixes only from the approved backlog, one at a time, with verification after each. Prevents scope creep and unapproved changes.

**NEVER DO THESE:**
- Do not rewrite files from scratch. Rewriting a file can delete methods/templates still referenced by the UI or other code.
- Do not use object identity in list tracking for replaceable items. Tracking by object identity re-renders/destroys entire rows when an item is replaced — stale UI.
- Do not assume historical bug status is current. A file may claim all bugs fixed, but an audit file may list pending ones. Always re-check.
- Do not declare done without build verification. Code that compiles in your head may not compile in reality.
- Do not conflate legacy/reference dirs with the active product. Reference copies are not the product. Do not push work to them or treat them as source of truth.
- Do not leave compile errors for "later." Broken files block the user and future agents. Fix in the same turn.
- Do not make UI/functionality changes without asking. Changing CSS grids, z-index, or behavior breaks user workflows.

## 4.6 Reading Scope

When told to "read the whole project," read ALL of it:

| Category | What to read |
|----------|-------------|
| Governance | `AGENTS.md`, `new agent.md` (this file's guidelines) |
| Project memory | `PROJECT_MEMORY.md` (this file — context, history, bug checklists, audits, migration plans) |
| Source | All backend controllers, models, data contexts, services, tests under `src/` |
| Config/ops | `package.json`, `tsconfig.json`, `eslint.config.mjs`, `esbuild.config.mjs`, `vitest.config.ts`, `.dockerignore`, `config/` dirs |
| Legacy/reference | `docs/` directory (FEATURE_MATRIX.md, ARCHITECTURE.md, IMPLEMENTATION_PLAN.md, THREAT_MODEL.md, TEST_PLAN.md, DECISIONS.md) |

## 4.7 Resume Instructions

**Step-by-step for the next agent to pick up where this left off:**

1. Read `PROJECT_MEMORY.md` (this file) fully to understand current state
2. Run `git status --short --branch` and `git log --oneline -10` to confirm branch state
3. Run `npx tsc -noEmit -skipLibCheck` to confirm clean TypeScript compilation
4. Run `npm run build` to confirm production build passes
5. Read `src/main.ts` to understand current plugin structure
6. Read `src/services/` and `src/commands/` to understand implemented features
7. Continue with the next precise task listed in section 4.2 above

## Completed Work Summary

**Phase 0 (COMPLETED)** — All 6 planning documents created in `docs/`
**Phase 1 (COMPLETED)** — Project foundation with manifest, package.json, tsconfig, eslint, vitest, src/main.ts, settings, types
**Phase 2 (IN PROGRESS)** — Core path and reference engine

**Implemented services:**
- `src/core/path-resolver.ts` — Path resolution service
- `src/core/reference-scanner.ts` — Reference scanning (markdown links, images, wiki embeds/links, HTML images, frontmatter)
- `src/core/safe-markdown-editor.ts` — Targeted span editing with code block/frontmatter preservation
- `src/core/operation-planner.ts` — Operation planning with validation, collision detection, dependency sorting
- `src/core/change-executor.ts` — Operation execution with dry-run support
- `src/core/rollback-manager.ts` — Rollback manager for undo operations
- `src/services/image-downloader.ts` — Remote image download with regex-based replacement
- `src/services/vault-auditor.ts` — Vault audit for broken links, missing attachments, orphaned files, unsafe filenames, duplicates
- `src/services/link-consistency.ts` — Link consistency checking (broken links, misplaced attachments)
- `src/services/attachment-organizer.ts` — Attachment organization with move plans
- `src/services/path-compatibility.ts` — Cross-platform path compatibility checking
- `src/services/unicode-name-normalizer.ts` — NFC Unicode normalization for filenames
- `src/services/sidecar-handler.ts` — Sidecar file handling (.excalidraw.md)
- `src/services/reference-scanner.ts` — Reference scanning service
- `src/services/path-compatibility-handler.ts` — Path conflict detection and repair
- `src/services/plugin-conflicts.ts` — Plugin conflict detection (blocking/warning)
- `src/services/plugin-dependents.ts` — Plugin dependents tracking
- `src/services/plugin-api.ts` — Cross-plugin API for other plugins
- `src/services/settings-migration.ts` — Settings migration between versions
- `src/services/first-load-notice.ts` — First load notice display
- `src/services/empty-folder-deletion.ts` — Empty folder deletion with behavior options
- `src/services/frontmatter-title-preservation.ts` — Frontmatter title preservation on rename
- `src/services/resource-lock.ts` — Resource locking (mutex) for concurrent operations

**Implemented commands (in `src/commands/`):**
- `localize-current-note.ts` — Localize remote images in current note
- `localize-folder.ts` — Localize remote images in folder
- `localize-vault.ts` — Localize remote images across vault
- `audit-attachment-links.ts` — Audit attachment links
- `delete-empty-folders.ts` — Delete empty folders
- `preview-attachment-organization.ts` — Preview attachment organization
- `find-duplicate-attachments.ts` — Find duplicate attachments
- `review-unused-attachments.ts` — Review potentially unused attachments
- `undo-last-operation.ts` — Undo last operation
- `normalize-unicode-names.ts` — Normalize Unicode names
- `check-path-compatibility.ts` — Check path compatibility

**Key architectural decisions:**
- Minimal dependency approach (no obsidian-lib ecosystem)
- Three-layer architecture: Core/Services/UI separation
- All features off by default (installing changes nothing)
- Read-only scans first, repairs after testing
- Preview before write — never auto-modify vault
- No auto-delete — never delete potentially unused attachments
- Mobile compatible — isDesktopOnly: false, avoid Node/Electron APIs
- MIT licensed with attribution
