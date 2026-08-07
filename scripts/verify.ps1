# Local smoke test (Windows). Uses @shreyaskapale/gitagent — the @open-gitagent package may crash on load.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

$files = @(
  "agent.yaml", "SOUL.md", "RULES.md", "DUTIES.md", "AGENTS.md",
  "skills/day-planner/SKILL.md", "skills/task-breaker/SKILL.md", "skills/focus-coach/SKILL.md",
  "tools/get-current-time.yaml", "tools/list-tasks.yaml",
  "memory/MEMORY.md", "memory/memory.yaml", "knowledge/index.yaml",
  "workflows/daily-planning.yaml", "HACKATHON.md"
)
foreach ($f in $files) {
  if (-not (Test-Path -LiteralPath $f)) { throw "Missing: $f" }
}
Write-Host "OK: required paths"

node scripts/check-contract.mjs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host "OK: contract checks"

npx --yes @shreyaskapale/gitagent@latest validate .
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$out = Join-Path $env:TEMP "focusflow-system-prompt.txt"
npx --yes @shreyaskapale/gitagent@latest export --format system-prompt -o $out
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Host "OK: exported sample to $out"

Write-Host "All checks passed."
