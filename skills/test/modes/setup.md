# First use of /test

Only when preferences are absent, inspect the target package's existing tests, workspace instructions, manifests, build tasks, lock files and integration checks. Reuse an existing runner or built in checks. Follow the package's own conventions even if a sibling differs.

## Choose only missing capabilities

1. Honor a deliberate alternative to a runner. Otherwise, if nothing is configured, offer a compatible runner, an existing project check with separate `/check verify`, or a one time check without saving a preference. Explain what each can prove.
2. For a runner, recommend an existing or compatible option using the project language and active environment. Ask about alternatives only when a choice remains. Include the existing native tool when sufficient. Do not install dependencies here.
3. For interface changes, confirm component rendering support only if needed. For browser flows offer the available browser runner or component coverage with separate runtime checks. Do not ask about browser tools for unrelated logic.

## Save the agreed choice

When permitted, write the selected shape to `test-preferences.json` at the target root. Use actual project values and an empty list for unused additions. Derive placement and naming from existing files or the runner's discovery rules. Omit unused optional fields. Never save credentials, private paths or permission to run.

Example with a runner

```json
{
  "tool": "<project runner>",
  "gate": null,
  "additionalTools": [],
  "e2eTool": "none",
  "testDir": "<project test directory>",
  "filePattern": "<project test pattern>",
  "packageManager": "<project package manager>"
}
```

Example of an alternative gate

```json
{
  "tool": null,
  "gate": "typecheck+verify"
}
```

Keep `tool` and `gate` explicit. Reread before writing to avoid overwriting a concurrent choice. Confirm the path or report that preferences remain unsaved. Return to the selected branch in `SKILL.md` for installation checks or the alternative gate.
