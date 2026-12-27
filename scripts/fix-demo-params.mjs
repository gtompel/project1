import fs from "node:fs"
import path from "node:path"

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, files)
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full)
  }
  return files
}

const files = [...walk("app/demo"), ...walk("app/api/demo")]
let changed = 0

for (const file of files) {
  let source = fs.readFileSync(file, "utf8")
  const original = source

  source = source.replace(
    /params: \{\s*([a-zA-Z0-9_]+): string\s*\}/g,
    "params: Promise<{ $1: string }>",
  )
  source = source.replace(
    /\{ params \}: \{ params: \{ ([a-zA-Z0-9_]+): string \} \}/g,
    "{ params }: { params: Promise<{ $1: string }> }",
  )

  if (source.includes("params: Promise<") && !source.includes("await params")) {
    source = source.replace(
      /export default async function ([A-Za-z0-9_]+)\(\{ params \}: ([^)]+)\) \{/,
      "export default async function $1({ params }: $2) {\n  const resolvedParams = await params",
    )
    source = source.replace(
      /export async function (GET|POST|PATCH|PUT|DELETE)\(([^)]*params[^)]*)\) \{/g,
      "export async function $1($2) {\n  const resolvedParams = await params",
    )
    source = source.replace(/params\.([a-zA-Z0-9_]+)/g, "resolvedParams.$1")
    source = source.replace(/await resolvedParams/g, "await params")
  }

  if (source !== original) {
    fs.writeFileSync(file, source)
    changed += 1
  }
}

console.log(`Updated params in ${changed} files`)
