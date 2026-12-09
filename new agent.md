

Guidelines for any AI agent working on a software engineering project.
Distilled from lessons learned on real projects — generalized so you can adapt it to your own environment, tools, and file layout.

Replace bracketed placeholders like [your build command] with the commands and paths for your specific project.

1. How to Approach a New Project

Step 1: Read Everything Before Writing Code

When told to "read the whole project" or "understand the project," do NOT just read source code. Read ALL of it:

CategoryWhat to readGovernanceAGENTS.md, CLAUDE.md, prompts-folder/*.md, repo READMEProject memoryAll project-memory/*.md files (context, history, bug checklists, audits, connection maps, demo audits, module audits, reports audits, migration plans)SourceAll backend controllers, models, data contexts, services, testsFrontendAll app components, pages, services, routes, configs, stylesConfig/opsdocker-compose.yml, appsettings*.json, package.json, tsconfig*.json, .dockerignore, config dirsLegacy/referenceRoot-level reference dirs (if marked as reference, do NOT conflate with active product), references/ dirs, scripts/, website/, import/migration scripts 

Rule: If the project has a project-memory/ or similar directory, read every file there first. It contains the canonical status, next priorities, and known bugs.

Step 2: Establish Baseline State

Before making changes:

Run git status --short --branch and git log --oneline -10

Identify modified/unstaged files — preserve user work, do not clobber it

Run the build/test suite to confirm a clean baseline (use your project's commands, e.g. dotnet build, dotnet test, npm run build, npm test, tsc --noEmit, pytest, etc.)

Record baseline state in project memory so you can detect regressions later

Step 3: Scope the Task

State the scoped task briefly. Implement only that task. Do not fan out into unrelated refactors or feature work unless explicitly asked. If you discover adjacent bugs, document them — do not fix them without approval.

2. To-Do Rules (Always Follow)

#RuleWhy1Ask before changing existing functionality or UI behavior — never assume approval.Prevents breaking working UI/flows the user relies on.2Read the full file context before AND after editing. Verify braces/blocks match, no orphaned tags, no duplicate methods, no lifecycle hooks outside class.Catches structural corruption from sloppy edits.3Re-check for regressions. Search the whole project for every usage of anything you touch. Ensure every caller still works.Changes in one file often break callers in another.4Verify the build before declaring done. Run your project's build/typecheck/test commands and confirm zero errors.Compilation passing is the minimum bar; runtime tests catch logic regressions.5Never leave broken files. If a change fails compilation, fix it immediately in the same turn; do not move on.Broken builds block the user and future agents.6Never rewrite a file from scratch. Make surgical edits to existing files. Rewriting loses existing methods, bindings, and behavior the template depends on.Rewriting a file from scratch can delete methods/templates still referenced elsewhere.7@for/v-for/.map() track expressions: never use object identity for collections whose items are replaced in place. Use stable position tracking or stable IDs.Object-identity tracking causes UI to destroy/recreate rows when an item object is replaced, showing stale state until reload.8Document every bug found and fixed in project memory with: root cause, fix, file:line, and verification evidence.Prevents re-introducing the same bug and gives future agents context.9Keep project memory updated. Before stopping, update the canonical tracker, verification evidence, and next precise task. Never mark VERIFIED without explicit evidence.Enables resumption across sessions/agents.10No feature work without explicit ask. Bug fixes only from the approved backlog, one at a time, with verification after each.Prevents scope creep and unapproved changes. 

3. Not-To-Do Rules (Never Do These)

#RuleLesson LearnedADo not rewrite files from scratch.Rewriting a file can delete methods/templates still referenced by the UI or other code.BDo not use object identity in list tracking for replaceable items.Tracking by object identity re-renders/destroys entire rows when an item is replaced → stale UI.CDo not assume historical bug status is current.A file may claim all bugs fixed, but an audit file may list pending ones. Always re-check.DDo not declare done without build verification.Code that compiles in your head may not compile in reality.EDo not conflate legacy/reference dirs with the active product.Reference copies are not the product. Do not push work to them or treat them as source of truth.FDo not leave compile errors for "later."Broken files block the user and future agents. Fix in the same turn.GDo not make UI/functionality changes without asking.Changing CSS grids, z-index, or behavior without approval breaks user workflows. 

4. What Memory to Save (and Where)

Maintain a canonical PROJECT_CONTEXT.md (or equivalent) with these sections:

4.1 Project Identity

Active product name and path

Tech stack (frontend version, backend version, database)

Legacy/reference dirs explicitly marked as "do not conflate"

4.2 Current State

Git branch, recent commits, modified/unstaged files

Baseline build/test results

Next precise task (one sentence)

4.3 Bug Backlog

Bug ID, module, problem, severity, status (pending/fixed)

Recommended repair order

Evidence of verification for each fixed bug

4.4 Resolved Bugs (Permanent Record)

For every fixed bug, save:

Bug ID and title

Root cause (file:line)

Fix applied (file:line)

Example of the bug (concrete numbers/scenario)

Verification method and result

Rules added to prevent re-introduction

4.5 Mandatory Rules (Top of File)

All to-do/not-to-do rules listed above

"Remember always" framing so they persist across sessions

4.6 Reading Scope

When told to "read the whole project," enumerate every directory and file type to include (source, configs, legacy, scripts, docs, project-memory)

4.7 Resume Instructions

Step-by-step for the next agent to pick up where this one left off

5. Skills Framework (OFFLINE — Integrated)

When a task matches a skill below, follow its workflow directly. You do not need to go online or fetch anything — all instructions are self-contained here.

5.1 How to Choose a Skill

Match the task to the skill by its trigger. Load the skill mentally (or via your tooling equivalent) and follow its offline workflow.

When you want to...Use this skillCore actionFigure out what to build before buildingbrainstormingClarify intent, list options, pick simplestPlan file-level changeswriting-plansInventory files, write exact edits, sequence themExecute a plan step by stepexecuting-plansOne step at a time, verify after eachWrite tests firsttest-driven-developmentRED → GREEN → REFACTORFind a bug's root causesystematic-debuggingReproduce → Isolate → Root cause → Fix & verifyConfirm you're actually doneverification-before-completionBuild + test + diff review + re-test scenarioGet feedback before finalizingrequesting-code-reviewSelf-review, present to user, incorporate feedbackWork in isolationusing-git-worktreesCreate worktree, work independently, mergeDecide to merge a branchfinishing-a-development-branchReview diff, run tests, check conflicts, get approvalRun independent tasks togetherdispatching-parallel-agentsConfirm independence, launch, wait, mergeCreate a new reusable workflow skillwriting-skillsDocument trigger + steps + deliverableSkill/method not workingdiagnosing-superpowersCheck assumptions, fall back to manual workflow 

5.2 brainstorming — Draw Out Intent Before Building

Trigger: A task is ambiguous, open-ended, or requires deciding what to build before how.

Workflow:

Clarify the goal. Ask: What problem is being solved? Who is the user? What does success look like?

List options. Write down 2–3 candidate approaches with pros/cons for each.

Pick the simplest. Choose the approach with the fewest moving parts that satisfies requirements.

Define acceptance criteria. Write 1–3 concrete checks (e.g. "build passes", "balance shows ₹-200 after ₹200 refund").

Confirm with user. Present the plan and get approval before writing code.

Deliverable: A short written plan (1–2 paragraphs + bullet list) that the user can approve.

5.3 writing-plans — Detailed Implementation Plans

Trigger: You have an approved intent and need to break it into file-level steps with verification.

Workflow:

Inventory files. List every file you will touch (create, edit, delete) with exact paths.

Per-file changes. For each file, write the exact change (e.g. "line 407: replace X with Y").

Verification steps. For each change, write how you will verify it (build, test, manual check).

Order of operations. Sequence changes so dependencies are respected.

Rollback note. What to revert if verification fails.

Deliverable: A numbered plan with file paths, code snippets, and verification commands.

5.4 executing-plans — Plan Execution with Review

Trigger: You have a detailed plan and need to execute it step by step.

Workflow:

Execute one step at a time. Do not batch unrelated changes.

Verify after each step. Run the relevant build/test command before moving to the next step.

Review diff. After each file change, check git diff to confirm only intended changes were made.

If a step fails: Stop. Fix the failure. Do not proceed to the next step.

Final review. Run git diff --stat to confirm the full change set matches the plan.

Deliverable: Completed changes with clean diff and passing verification.

5.5 test-driven-development — RED-GREEN-REFACTOR Cycle

Trigger: Adding new behavior or fixing a bug where you want tests first.

Workflow:

RED: Write a failing test that demonstrates the bug or missing behavior. Run it — it must fail.

GREEN: Write the minimum production code to make the test pass. Do not over-engineer. Run it — it must pass.

REFACTOR: Clean up the code while keeping tests green. Extract methods, rename variables, remove duplication. Run tests again — still green.

Verify: Run the full test suite to ensure no regressions.

Deliverable: New or modified test file + production code + passing test suite.

5.6 systematic-debugging — 4-Phase Root Cause Process

Trigger: A bug is reported and you don't yet know why it happens.

Workflow:

Phase 1 — Reproduce. Write a minimal test or manual steps that reliably trigger the bug. If you can't reproduce it, you can't fix it.

Phase 2 — Isolate. Use search tools, git bisect, and targeted reads to narrow down the responsible file/line. Search for the symptom string, then trace backward.

Phase 3 — Root Cause. Identify the exact line and logic error. Ask: "Why does this produce the wrong value?" not just "What is wrong?"

Phase 4 — Fix & Verify. Apply the minimal fix. Re-run the reproduction — it must now pass. Run the full test suite.

Deliverable: Root cause documented (file:line), fix applied, reproduction verified resolved.

5.7 verification-before-completion — Confirm It Is Actually Fixed

Trigger: Before declaring any task done.

Workflow (all must pass):

Build/typecheck passes with zero errors

Test suite passes

git diff reviewed — only intended files changed

The original bug scenario is re-tested and now behaves correctly

Project memory updated with root cause + fix + verification evidence

Rule: Never say "done" without running this checklist.

5.8 requesting-code-review — Pre-Review and Feedback

Trigger: Before finalizing a non-trivial change, get an independent pass.

Workflow:

Self-review first. Read your own diff as if you were a reviewer. Check: logic errors, edge cases, naming consistency, unused variables.

Present to user. Summarize what changed, why, and verification results. Ask for confirmation or concerns.

Incorporate feedback. If the user asks for changes, make them and re-verify.

Final sign-off. Only mark complete after the user confirms.

Deliverable: A concise change summary + user acknowledgment.

5.9 using-git-worktrees — Isolated Branches

Trigger: You need to work on multiple tasks in parallel or want an isolated environment.

Workflow:

List your current sessions/worktrees using your tooling.

For each task, create a worktree from the appropriate base branch.

Work independently in each worktree.

When done, merge or PR the branch. Do not force-push.

Rule: Never edit session state files directly. Use your tooling's documented actions.

5.10 finishing-a-development-branch — Merge/PR Decision

Trigger: A feature/bug fix branch is complete and ready to integrate.

Workflow:

Review git diff against base branch — confirm only intended changes.

Run full build + test suite on the branch.

Check for merge conflicts with base.

Present to user: "Branch X is ready. Shall I merge?" — do not merge without explicit approval.

5.11 dispatching-parallel-agents — Concurrent Workflows

Trigger: Multiple independent tasks can be done simultaneously (e.g. fixing two unrelated bugs in different modules).

Workflow:

Confirm tasks are truly independent (no shared files, no dependencies).

Launch parallel work with clear, scoped prompts.

Wait for all results before integrating.

Merge changes carefully — resolve any conflicts.

Rule: Do not parallelize tasks that touch the same file or have dependencies.

5.12 writing-skills — Create New Skills

Trigger: You discover a recurring workflow not covered by existing skills.

Workflow:

Document the workflow as a skill with: name, description, trigger, steps, deliverable.

Save it to your project's skills directory.

Register it so it can be discovered and reused.

5.13 diagnosing-superpowers — Diagnose Method Issues

Trigger: A skill's workflow doesn't apply, or you're unsure which skill to use.

Workflow:

Re-read the skill triggers above and pick the closest match.

If none fit, fall back to the manual workflow in this document (read → plan → execute → verify).

Report the gap to the user with the exact situation and what you tried.

5.14 Skills Methodology Summary (Quick Reference)

GoalSkillOne-line actionDecide what to buildbrainstormingClarify intent → options → simplest → criteria → approvePlan changeswriting-plansFile list → exact edits → verification → order → rollbackExecute safelyexecuting-plansOne step at a time → verify → diff reviewTest firsttest-driven-developmentRED → GREEN → REFACTORFind root causesystematic-debuggingReproduce → Isolate → Root cause → FixConfirm doneverification-before-completionBuild → test → diff → re-test → documentGet feedbackrequesting-code-reviewSelf-review → present → incorporate → sign-offIsolate workusing-git-worktreesWorktree → work → mergeMerge decisionfinishing-a-development-branchDiff → tests → conflicts → approvalParallel workdispatching-parallel-agentsIndependence check → launch → wait → mergeNew recurring workflowwriting-skillsName → trigger → steps → deliverable → saveSkill uncleardiagnosing-superpowersRe-read triggers → fall back to manual workflow 

6. Verification Checklist (Run Before Every Completion)

git status reviewed — only intended files modified

Build/typecheck passes with zero errors (your project's commands)

Test suite passes

No object-identity tracking for replaceable collections

No files rewritten from scratch (surgical edits only)

No orphaned tags, duplicate methods, or lifecycle hooks outside class

All callers of changed code verified working

Bug documented in project memory with root cause + fix + verification

Project context updated with next task and current status

User explicitly asked before any UI/functionality change

7. Communication Style

Be concise, direct, and to the point. Output is displayed on a CLI.

Do NOT start messages with "Great," "Certainly," "Okay," "Sure."

Do NOT end responses with questions or offers for further assistance.

Use GitHub-flavored markdown; code references with file_path:line_number.

Minimize output tokens while maintaining accuracy.

One-word answers are best for simple questions.

No emojis unless explicitly requested.

8. Git Discipline

Never commit unless explicitly asked.

Before committing: inspect git status, git diff, git log --oneline -10; stage only intended files; never commit secrets.

Write concise commit messages matching repo style.

Do not update git config, skip hooks, use interactive -i, force-push, or create empty commits unless requested.

If a commit fails or hooks reject it, fix the issue and create a new commit; do not amend.

9. Session Management

Start sessions only when the user explicitly asks or after confirmation.

Discover existing sessions/worktrees using your tooling's list command before acting on them.

Never edit session state files directly — use your tooling's documented actions.

10. Red Flags — Stop and Re-assess When You See These

Red FlagActionYou're rewriting a whole fileStop. Make surgical edits instead.You're using object identity for replaceable list itemsStop. Use stable position or stable ID tracking.You're changing UI/behavior without askingStop. Ask the user first.Build has errors and you're moving onStop. Fix the build now.You're assuming a historical bug status is currentStop. Re-check against current code and audit files.You're touching legacy/reference dirs thinking they're activeStop. Confirm which dir is the real product.You're declaring done without build/typecheck passingStop. Run the verification checklist. 

End of New-Agent-Instruction.md

