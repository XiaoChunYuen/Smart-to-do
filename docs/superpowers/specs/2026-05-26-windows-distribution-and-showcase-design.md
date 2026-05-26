# Smart To-Do Windows Distribution And Showcase Design

Date: 2026-05-26
Project: `smart-to-do`
Status: Approved for spec drafting

## Summary

This design reshapes the current project from a developer-oriented Electron app with optional OCR into a Windows-first desktop product that is easy to open, easy to share, and supported by a polished showcase page.

The work is intentionally sequenced in three phases:

1. Improve launch and everyday open behavior for local use
2. Make the app distributable to other Windows users without Python or developer tooling
3. Create a showcase page that presents the product and provides a download path

OCR is explicitly removed from scope. The shipped product becomes a pure Electron + React + TypeScript desktop app.

## Goals

- Make the app feel like a normal Windows desktop application
- Let users install and open it without Node.js, Python, or manual scripts
- Remove OCR-related setup friction from the product
- Provide a clear download and presentation surface for external users
- Preserve the current core value of the app: lightweight local task and schedule management

## Non-Goals

- Cross-platform packaging for macOS or Linux
- Auto-update infrastructure in this phase
- Account system, cloud sync, or online storage
- Replacing the current core UI with a substantially different product concept
- Rebuilding the app into a web-first SaaS

## Current State

The project is currently a desktop app built with Electron, Vite, React, TypeScript, Zustand, and local JSON persistence. It also includes a Python OCR pipeline and renderer/main-process integration for OCR-based schedule import.

The main friction points are:

- Local launching still depends on a developer-style flow and a helper script
- External users would face packaging uncertainty and OCR/Python setup problems
- The project lacks a dedicated public-facing product page for explanation and downloads

## Product Direction

The shipped application should behave like a standard Windows productivity tool:

- Installable through a Windows installer
- Openable through desktop and Start menu shortcuts
- Usable without Python or any external runtime
- Closable like a normal application by default
- Still able to offer tray and shortcut behavior as optional enhancements

The overall presentation should feel cohesive across the app and the showcase page, preserving the existing floating, glassy, lightweight visual identity.

## Architecture Direction

### App scope after OCR removal

The app will retain:

- Task management
- Schedule management
- Local persistence
- Window controls such as always-on-top, fold/unfold, drag, and resize
- Optional tray presence
- Optional login/startup preference

The app will remove:

- OCR modal flows
- OCR hook usage
- OCR IPC channel and handler registration
- Python OCR service dependency and related product copy
- Packaging assumptions that require Python on the user machine

### Distribution model

The primary shipping target will be a Windows installer produced through `electron-builder` with NSIS.

Distribution will assume:

- Main downloadable artifact: installer `.exe`
- Optional future artifact: portable build, not required in this phase
- Hosting target: GitHub Releases

### Showcase model

The showcase will be a single-page product presentation with a mixed audience:

- Product users who want to understand features and download the app
- Developer/design audiences who want to understand implementation and project intent

## User Experience Design

### Phase 1: Easier opening

The app should open like a normal installed Windows application.

Behavior changes:

- Desktop and Start menu shortcuts become the primary entry points
- The current helper launch script is no longer treated as a user-facing launch mechanism
- Closing the app from the main window should exit by default
- Tray support remains available but should not replace expected close behavior
- Login-at-startup remains optional and off by default

Rationale:

- This matches standard Windows expectations
- It lowers first-use confusion
- It avoids the feeling that the app is a tool only its author can run

### Phase 2: External usability

External users should be able to:

1. Visit a download page
2. Download a Windows installer
3. Install the app
4. Open it from the desktop or Start menu
5. Use all shipped features without extra dependencies

Because OCR is removed, there is no hidden Python setup path and no split experience between "app works" and "OCR works if configured."

### Phase 3: Showcase page

The page should read as a product page first and a project page second.

Planned sections:

- Hero section with product name, value proposition, download CTA, and visual preview
- Core features
- Usage scenarios
- UI gallery
- Developer perspective
- Download and system requirements

Visual direction:

- Glassmorphism-inspired surfaces
- Floating cards and soft depth
- Alignment with the app's existing aesthetic
- A more polished and editorial presentation than a default project README

## Component-Level Changes

### App changes

The following areas are expected to change:

- Renderer UI that exposes OCR-related actions and forms
- Shared types and constants related to OCR flows if still present
- Main-process IPC router and OCR handler registration
- Dependency manifest and Python-related documentation
- Packaging configuration and user-facing launch instructions

Key behavior decision:

- Closing the main window should quit the app by default instead of hiding it

This is a deliberate product shift. If tray hide-on-close remains desirable later, it should be user-configurable rather than the default.

### Packaging changes

The Windows packaging path should ensure:

- Installer output to a stable release folder
- Desktop and Start menu shortcuts enabled
- Clear product name and icon behavior
- Installation flow suitable for non-technical users

The package metadata should reflect a release-ready Windows app rather than a dev setup artifact.

### Showcase page changes

The showcase page should likely live inside the existing project for now, using the same frontend toolchain unless a simpler static export path proves cleaner during implementation planning.

The page should support:

- Product screenshots
- Download CTA
- Feature cards
- Technical summary
- Responsive layout for desktop and mobile

## Data Flow

### App runtime

No fundamental persistence redesign is needed.

Expected runtime flow:

- Renderer reads and mutates tasks/schedules via the existing storage abstraction
- Electron uses local JSON persistence
- Browser preview mode can still fall back to localStorage during development if retained

### Showcase page

The page can remain static in this phase.

Expected content/data approach:

- Copy and screenshots are committed as project assets
- Download button points to a GitHub Releases URL or a version-resolved release endpoint
- No CMS, analytics, or dynamic backend is required for the first version

## Error Handling

### App

The app should continue to fail gracefully on local storage load/save issues, but the removal of OCR should eliminate a major class of dependency and subprocess errors.

Important checks after OCR removal:

- No orphaned UI controls leading to missing handlers
- No preload or IPC calls referencing removed OCR channels
- No build or startup path assuming Python assets exist

### Packaging

Packaging errors should be surfaced during the build step with a clean documented release procedure.

Important packaging failure modes to cover in implementation:

- Missing app assets such as icons
- Incorrect installer metadata
- Output artifacts not matching download links

### Showcase page

Important content-level safeguards:

- Download link must never point to a missing asset
- If no public release exists yet, the CTA should degrade to a repository/release page rather than a broken direct download

## Testing Strategy

### Functional app testing

- Verify the app launches from the packaged installer on Windows
- Verify tasks and schedules can be created, edited, and deleted
- Verify fold/unfold, drag, resize, and always-on-top still work
- Verify close behavior exits the app by default
- Verify tray behavior still works when invoked explicitly
- Verify startup/login toggle behaves as expected

### Regression testing after OCR removal

- Verify the app builds without Python dependencies
- Verify no renderer crashes from removed OCR UI paths
- Verify no main-process startup errors from removed OCR registration

### Showcase testing

- Verify layout on desktop and mobile widths
- Verify download CTA resolves correctly
- Verify screenshots and visual assets load in production build

## Release Strategy

Recommended first release sequence:

1. Remove OCR and stabilize the app build
2. Adjust close/open behavior and Windows launch expectations
3. Produce an installable Windows build
4. Publish the installer to GitHub Releases
5. Launch the showcase page with the live download entry

This sequence ensures the page never advertises a product that is not yet installable.

## Risks And Trade-Offs

### Removing OCR

Pros:

- Greatly simplifies installation and distribution
- Removes Python dependency and subprocess failure surface
- Clarifies the app's core identity

Trade-off:

- The project loses a distinctive experimental feature

This trade-off is accepted because ease of use and shareability are the current top priorities.

### Default close behavior

Pros:

- Matches user expectation for a normal Windows app
- Reduces accidental confusion around hidden tray state

Trade-off:

- Some power-user convenience is reduced for users who liked hide-to-tray behavior

This is acceptable for the first public-friendly release.

### Single-project showcase

Pros:

- Easier maintenance
- Shared assets and branding
- Faster delivery

Trade-off:

- Slightly more coupling between product and marketing/presentation code

This is acceptable for the current stage of the project.

## Acceptance Criteria

The design will be considered implemented successfully when:

- OCR is fully removed from the shipped product surface and build path
- The app can be installed and opened on Windows without developer tooling
- Desktop and Start menu entry points exist after installation
- Closing the main window exits the app by default
- A releasable Windows installer is produced
- A showcase page exists with product positioning, screenshots, and download CTA
- The download CTA points to a real release location

## Open Questions Resolved

- Target platform: Windows only
- Product mode: normal desktop software, not default always-on assistant
- Showcase style: hybrid product page plus developer/project presentation
- OCR: removed from scope and intended product

## Implementation Boundaries

This spec is focused enough for one implementation plan, but the work should still be executed in ordered milestones:

1. OCR removal and app behavior cleanup
2. Packaging and Windows distribution polish
3. Showcase page design and integration

That ordering should be preserved during planning and execution.

## Notes

- The current workspace is not a Git repository, so this spec cannot be committed from the current directory state
- If the project is later placed under Git, this spec should be committed before implementation begins
