#!/usr/bin/env node
/**
 * Project hook: keep front-end code in line with Chrome's Modern Web Guidance.
 *
 *   pre  (PreToolUse, Edit|Write)  -> before a web file under src/ is written, remind Claude to
 *                                     search/retrieve the modern-web-guidance skill first.
 *   post (PostToolUse, Edit|Write) -> after it is written, run `legacy-scan` on that one file and
 *                                     feed any legacy-pattern findings back to Claude.
 *
 * Never blocks an edit: any failure (offline, npx error) exits 0 silently.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";

const mode = process.argv[2];
const WEB_EXT = /\.(css|tsx|ts|jsx|js|mjs|html)$/i;

function readStdin() {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => (data += c));
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", () => resolve(""));
  });
}

function emit(event, context) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: event, additionalContext: context } }));
}

let input;
try {
  input = JSON.parse((await readStdin()) || "{}");
} catch {
  process.exit(0);
}
const file = input.tool_input?.file_path || input.tool_response?.filePath;
if (!file) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
const rel = path.relative(root, path.resolve(root, file)).split(path.sep).join("/");
if (rel.startsWith("..") || !rel.startsWith("src/") || !WEB_EXT.test(rel)) process.exit(0);

if (mode === "pre") {
  emit(
    "PreToolUse",
    `Project rule (D:\\Final): before writing front-end code in ${rel}, use the modern-web-guidance skill ` +
      `(search the capability, retrieve the guide, apply it with its fallbacks). Keep the visible layout unchanged unless the user asked otherwise.`,
  );
  process.exit(0);
}

if (mode === "post") {
  let report;
  try {
    // Run npx through node itself (no shell), so paths like "src/app/(solutions)/x.css" pass through intact.
    const npxCli = path.join(path.dirname(process.execPath), "node_modules", "npm", "bin", "npx-cli.js");
    const args = ["-y", "modern-web-guidance@latest", "legacy-scan", rel, "--json"];
    const out = execFileSync(process.execPath, [npxCli, ...args], {
      cwd: root,
      encoding: "utf8",
      timeout: 50000,
      stdio: ["ignore", "pipe", "ignore"],
    });
    report = JSON.parse(out.slice(out.indexOf("{")));
  } catch {
    process.exit(0);
  }
  if (!report?.totalFindings) process.exit(0);

  const lines = [];
  for (const g of report.guides ?? []) {
    for (const r of g.rules ?? []) {
      for (const f of r.findings ?? []) lines.push(`- line ${f.line}: ${f.message} (guide: ${g.guideId})`);
      if (r.verifierRubric) {
        lines.push(`  keep when: ${r.verifierRubric.keepWhen?.join(" | ")}`);
        lines.push(`  drop when: ${r.verifierRubric.dropWhen?.join(" | ")}`);
      }
    }
  }
  emit(
    "PostToolUse",
    `Modern Web Guidance legacy-scan found ${report.totalFindings} legacy pattern(s) in ${rel}:\n${lines.join("\n")}\n` +
      `Verify each against its keep/drop rubric; for real ones run \`npx.cmd -y modern-web-guidance@latest retrieve "<guide>"\` and apply it without changing the layout.`,
  );
}
