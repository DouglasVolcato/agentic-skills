# /develop UI guide

Read after the gate in `SKILL.md`. Use the user's platform and stack. The paths below are relative to this skill. Use native file tools. If a question picker is unavailable, present the same choices in text.

## 1. Identify what to build

Read the task, relevant acceptance criteria and approved brief when applicable. Keep the task, primary action, layout, reference, asset plan and visible states they settle. Track each applicable `UX-1` style check alongside its AC. Resolve a conflict through the gate before writing.

Inspect the target workspace's actual styling, themes, type, icons, accessibility primitives, navigation and nearby components. Keep established systems and supported themes. A new dependency or design system needs a recorded decision.

- **Component** → define inputs and events first. Match local naming and exports. Keep navigation and screen data fetching in the caller. Include the project's usual story or preview if used.
- **Screen** → use the app shell, navigation and data source the spec identifies. Show loading, empty, success and failure states where applicable.
- **Facade** → use a clearly marked local mock until the agreed data integration task. Other approaches bind the planned slice to its real source. A tutorial always stays isolated.

## 2. Resolve the design source once

Use the source selected in the spec or approved brief. A connected design tool alone does not select it. For a small change without a specified source, match the nearest working UI. Ask only when there is a genuine unresolved choice. Offer project specific alternatives with one recommendation and why.

Read only the applicable route.

| Source | Guide |
| --- | --- |
| Connected design tool chosen in the decision | `ui/mcp.md` |
| Supplied screen image or images | `ui/image.md` |
| Existing `design.md`, theme or components | `ui/existing.md` |
| New direction or brand reference established in the decision | `ui/generate.md` |

Keep `design.md` in the project or workspace as the shared guide to character, composition, component use and accessibility. Point to real theme files for values. Update only affected sections when this task introduces a system or changes a shared rule. Reuse the approved brief for feature details. Never copy token tables into either file or overwrite curated text.

## 3. Build and inspect

Follow `ui/implementation.md` for assets, composition, implementation and the visual review. Use `checklist.md` in Phase 5. Preserve a simple form when it serves the whole task. Treat clutter, lost actions, inaccessible states and unexpected overflow as defects.
