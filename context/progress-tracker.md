# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Foundation

## Current Goal

- 02 Editor is done. The next feature spec is not yet defined.

## Completed

- 01 Design System: shadcn/ui (Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea), `lucide-react`, `lib/utils.ts` `cn()`, dark theme tokens in `app/globals.css`.
- 02 Editor: `EditorNavbar` and `ProjectSidebar` are mounted on `/editor` via `EditorShell`. The `EditorDialog` pattern is available for future use. New Project has no action yet.

## In Progress

- None.

## Next Up

- Add the next planned feature unit here.

## Open Questions

- Add unresolved product or implementation questions here.

## Architecture Decisions

- shadcn/ui uses the `base-nova` style (Base UI primitives, not Radix).
- `cn()` comes from shadcn's `cn` package, re-exported by `lib/utils.ts`.
- shadcn variables in `globals.css` map onto the tokens in `ui-context.md`. `<html>` always has `dark`.
- `bg-base` is a custom `@utility`, not a theme colour, so `text-base` stays a font size.

## Session Notes

- shadcn default radii are smaller than the scale in `ui-context.md`; apply `rounded-*` via `className` where used.
