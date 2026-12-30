# Tool skills & MCP sweep (offer matching Agent Skills and MCP servers)

Read this from the greenfield mode (after scaffold) and the whole-repo mode, once the real stack is known (greenfield: from the scaffolded manifests read in Step 1; brownfield: from the repo scan). `/architect` offers when a tool is chosen; this covers whatever is already installed.

## Step 1: Ask first (the consent gate)

<!-- TOOL-CONSENT:START (identical in /architect, /audit and /sync; edit all or none) -->
**Asking is mandatory. Searching is not.** Nothing is searched, fetched, installed, or spawned for Agent Skill and MCP discovery until the engineer has picked. Offer four choices: find them for me, I will name the ones I want, no and record the decline, or not now. Only the first may run a search command. Never silently skip the offer, and never run a search before the engineer agrees to one.
<!-- TOOL-CONSENT:END -->

## Offer the missing capability

Explain in one sentence where a skill could supply conventions or a connected service could supply live context. Use the engineer's language, suggest one choice with a reason, and allow free text.

1. **Find them for me.** Search only for uncovered tools in scope. A search grants no installation or connection rights.
2. **I will name them.** Use only the named candidates. Run no search.
3. **No, record this.** Record an explicit decline for the named tools and stop discovery.
4. **Not now.** Defer the offer without recording a decline.

## Discover only with search consent

Build `TOOL_DISCOVERY_SET` from relevant technologies and aliases. Exclude installed skills, connected services and explicit declines already recorded in applicable `AGENTS.md` files. Use the host's available catalogs and connector listings. If authorized, check official sources within five searches and eight pages total. Use public tool names only. Never send project files, private identifiers or secrets.

A read only helper may gather candidates while other work continues, otherwise search inline. Keep decisions on the main thread. Report missing access or unavailable catalogs and continue the main task. Never invent results, assume a registry client or install one to perform discovery.

## Act on a choice

For found or named candidates, identify the source, missing capability and requested access. Offer verified skills grouped by tool and optional MCP servers separately. Include skip and decline. Install or connect only specific selections explicitly authorized for this project, using a supported host mechanism. Where manual setup is needed, report it as pending. Verify availability before recording anything as installed or connected.

## Record in the nearest context

Use `INSTALLED_SKILLS`, `MCP_SERVERS` and `DECLINED_TOOLS` for the `## Agent skills` section per `agent-prompt.md`. Keep shared conventions at root and local ones in the relevant area. Report deferred or unavailable capabilities separately. An optional catalog is never a prerequisite for writing the project context.
