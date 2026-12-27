import fs from "node:fs"
import path from "node:path"

const roots = [
  "app/demo",
  "app/api/demo",
  "modules/hr",
  "modules/gto",
  "modules/fitportal",
]

const replacements = [
  [/href=\{`\/workouts\//g, "href={`/demo/fitportal/workouts/"],
  [/href=\{`\/blog\//g, "href={`/demo/fitportal/blog/"],
  [/href=\{`\/nutrition\//g, "href={`/demo/fitportal/nutrition/"],
  [/href=\{`\/admin\//g, "href={`/demo/fitportal/admin/"],
  [/href="\/admin\//g, 'href="/demo/fitportal/admin/'],
  [/href='\/admin\//g, "href='/demo/fitportal/admin/"],
  [/href=\{`\/workouts\/\$\{/g, "href={`/demo/fitportal/workouts/${"],
  [/router\.push\(`\/admin\//g, "router.push(`/demo/fitportal/admin/"],
  [/router\.push\("\/admin\//g, 'router.push("/demo/fitportal/admin/'],
  [/router\.push\('\/admin\//g, "router.push('/demo/fitportal/admin/"],
  [/`\/api\/workouts/g, "`/api/demo/fitportal/workouts"],
  [/"\/api\/workouts"/g, '"/api/demo/fitportal/workouts"'],
  [/`\/api\/blog/g, "`/api/demo/fitportal/blog"],
  [/"\/api\/blog"/g, '"/api/demo/fitportal/blog"'],
  [/`\/api\/nutrition/g, "`/api/demo/fitportal/nutrition"],
  [/"\/api\/nutrition"/g, '"/api/demo/fitportal/nutrition"'],
  [/`\/api\/planner/g, "`/api/demo/fitportal/planner"],
  [/"\/api\/planner"/g, '"/api/demo/fitportal/planner"'],
  [/from "@prisma\/client"/g, 'from "@fit/lib/types"'],
  [/from '@prisma\/client'/g, "from '@fit/lib/types'"],
  [/\/professional-female-avatar\.png/g, "/demo/hr/professional-female-avatar.png"],
  [/\/professional-male-avatar\.png/g, "/demo/hr/professional-male-avatar.png"],
  [/\/professional-male-avatar-2\.png/g, "/demo/hr/professional-male-avatar-2.png"],
  [/\/professional-male-manager\.png/g, "/demo/hr/professional-male-manager.png"],
  [/\/professional-female-designer\.png/g, "/demo/hr/professional-female-designer.png"],
  [/"\/placeholder\.svg"/g, '"/demo/hr/placeholder.svg"'],
  [/'\/placeholder\.svg'/g, "'/demo/hr/placeholder.svg'"],
  [/actionUrl: "\/tasks\//g, 'actionUrl: "/demo/hr/tasks/'],
]

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, files)
    else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) files.push(full)
  }
  return files
}

let changed = 0
for (const root of roots) {
  for (const file of walk(root)) {
    let source = fs.readFileSync(file, "utf8")
    const original = source
    const isFit = file.includes("fitportal")
    for (const [pattern, value] of replacements) {
      if (!isFit && String(pattern).includes("placeholder")) {
        source = source.replaceAll(pattern, value)
        continue
      }
      if (isFit && String(pattern).includes("/demo/hr/placeholder")) {
        source = source.replaceAll('"/placeholder.svg"', '"/demo/fitportal/placeholder.svg"')
        source = source.replaceAll("'/placeholder.svg'", "'/demo/fitportal/placeholder.svg'")
        source = source.replaceAll('"/placeholder.svg?', '"/demo/fitportal/placeholder.svg?')
        continue
      }
      source = source.replace(pattern, value)
    }
    if (isFit) {
      source = source.replaceAll('"/placeholder.svg"', '"/demo/fitportal/placeholder.svg"')
      source = source.replaceAll("'/placeholder.svg'", "'/demo/fitportal/placeholder.svg'")
      source = source.replaceAll('"/placeholder.svg?', '"/demo/fitportal/placeholder.svg?')
    }
    if (source !== original) {
      fs.writeFileSync(file, source)
      changed += 1
    }
  }
}

console.log(`Updated ${changed} demo files`)
