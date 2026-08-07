import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const required = [
  "agent.yaml", "SOUL.md", "RULES.md", "DUTIES.md", "AGENTS.md", "LICENSE", "SECURITY.md",
  "skills/day-planner/SKILL.md", "skills/task-breaker/SKILL.md", "skills/focus-coach/SKILL.md",
  "skills/session-review/SKILL.md", "tools/get-current-time.yaml", "tools/list-tasks.yaml",
  "tools/get-session-context.yaml", "memory/MEMORY.md", "memory/memory.yaml", "knowledge/index.yaml",
  "knowledge/privacy-and-boundaries.md", "workflows/daily-planning.yaml", "workflows/break-down-stuck-task.yaml",
  "workflows/session-review.yaml", "workflows/focus-reentry.yaml", "HACKATHON.md"
];

const errors = [];
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file));
const requireText = (file, pattern, label = pattern) => {
  if (!exists(file)) return;
  if (!pattern.test(read(file))) errors.push(`${file}: missing ${label}`);
};

for (const file of required) if (!exists(file)) errors.push(`missing required file: ${file}`);

for (const skill of ["day-planner", "task-breaker", "focus-coach", "session-review"]) {
  requireText(`skills/${skill}/SKILL.md`, /^---\s*\n[\s\S]*?^name:\s*\S+/m, "frontmatter name");
  requireText(`skills/${skill}/SKILL.md`, /^description:\s*.+$/m, "frontmatter description");
}

requireText("agent.yaml", /^version:\s*\S+/m, "manifest version");
for (const name of ["day-planner", "task-breaker", "focus-coach", "session-review"]) {
  requireText("agent.yaml", new RegExp(`^  - ${name}$`, "m"), `skill ${name}`);
}
for (const name of ["get-current-time", "list-tasks", "get-session-context"]) {
  requireText("agent.yaml", new RegExp(`^  - ${name}$`, "m"), `tool ${name}`);
}

requireText("RULES.md", /five|5/i, "five-priority cap");
requireText("DUTIES.md", /planner[\s\S]*coach[\s\S]*reviewer/i, "role separation");
requireText("SECURITY.md", /Never commit API keys/i, "secret-handling guidance");
requireText("memory/memory.yaml", /deletion_requests_are_immediate:\s*true/, "memory deletion policy");

if (exists("memory/MEMORY.md") && read("memory/MEMORY.md").split(/\r?\n/).length > 200) {
  errors.push("memory/MEMORY.md: exceeds the 200-line limit");
}

const tracked = execFileSync("git", ["ls-files"], { encoding: "utf8" }).trim().split(/\r?\n/);
for (const file of tracked) {
  if (!file || file === ".env.example" || !exists(file)) continue;
  const content = read(file);
  if (/-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/.test(content)) errors.push(`${file}: private key detected`);
  if (/AKIA[0-9A-Z]{16}/.test(content)) errors.push(`${file}: AWS access key pattern detected`);
}

if (errors.length) {
  console.error(`Contract check failed (${errors.length} error${errors.length === 1 ? "" : "s"})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Contract check passed: ${required.length} required files and policy invariants verified.`);
