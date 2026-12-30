# Optional web experience patterns

## Compare a visual concept

Choose one primary reference when relevant and available. Describe a principle worth adapting, which elements belong to the reference, and how the result will differ. Reuse existing identity before inventing one. For each direction show what the user sees first, what they can do, and what changes after that action. Compare an actual composition rather than a list of colors. For example, a working queue with inline controls favors comparison, while one item at a time favors focused decisions. Choose using the frequency, urgency and cost of mistakes.

When a visual preview is available and requested, compare the same content and state at narrow and wide widths. Record a reference to the preview. Label a sketch as a sketch. Never present a text description as a render. Ask for the choice before elaborating dependent screens. Preserve a short path back to the core task.

## Storyboard motion or depth

Use the least expensive representation that conveys the relationship. A single change of state can use a short transition. An annotated projection over a photo may explain depth. A spatial scene earns its cost when the viewpoint, sequence or object interaction matters.

For each important beat specify trigger, change, duration, interruption, resting state and equivalent text or control. For 3D include viewpoint, lighting, materials, asset source and framing on a narrow screen. Keep meaningful text and actions available outside the render. Example:

| Moment | Visible change | Equivalent without motion |
| --- | --- | --- |
| Request received | A document enters the frame | Order summary |
| Processing | One trace moves through the diagram | Current step highlighted |
| Outcome | The corresponding total changes | Final value and next action |

Name the device class, initial payload and frame budget to test. Mark estimates as proposed until measured. Define a simpler scene, then a static frame if loading, power, motion preference or graphics support require it. Skip autoplay for reduced motion. Explain how focus, back navigation, resize, context loss and hidden tabs affect the scene. Do not hijack page scrolling.

## Guided practice

If the person only needs to locate a feature, highlight a visible control in observation mode. If they need to practice, simulate the smallest useful change on a fictional item. For each step record the target for narrow and wide layouts, instruction, simulated action, feedback, escape route and focus destination.

Example: select a fictional reading goal, mark the sample day in the preview, then leave. The original page, filters and unsaved inputs return unchanged. Replaying begins with a clean example. Opening a real action requires leaving the tutorial and starting it deliberately.

Specify the boundary explicitly. The practice view cannot call production handlers, submit real forms, persist progress, enqueue work or emit analytics. A mask over a live submit button alone does not isolate it. If a target is missing or permissions change, skip the affected step or exit safely. Include verification of attempted effects, even if a test double blocks them.
