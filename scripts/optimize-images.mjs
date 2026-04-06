/**
 * Wedding portfolio image optimizer (sharp-cli)
 *
 * WHEN TO RUN
 * -----------
 * - After adding, removing, or replacing images under `src/brollop_portfolio`.
 * - Before shipping / CI if sources changed and you commit `src/assets/optimized`.
 *
 * The script WIPES and rebuilds `src/assets/optimized` each run. You must run it
 * whenever new originals appear, or the app will miss WebP files (globs in images.ts).
 *
 * OUTPUT
 * ------
 * - Reads:  `src/brollop_portfolio` (recursive .jpg / .jpeg / .png)
 * - Writes: `src/assets/optimized` (mirrored paths, `.webp`)
 * - Max width 1600px, aspect preserved, no upscaling (`--withoutEnlargement`)
 * - WebP quality ~70 (`-mq70`)
 */

import { spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..")
const INPUT_ROOT = path.join(ROOT, "src", "brollop_portfolio")
const OUTPUT_ROOT = path.join(ROOT, "src", "assets", "optimized")
const SHARP_CLI = path.join(ROOT, "node_modules", "sharp-cli", "bin", "cli.js")

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".JPG", ".JPEG", ".PNG"])

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const ent of entries) {
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) {
      walk(full, files)
    } else if (ent.isFile()) {
      if (ent.name === "images.ts" || ent.name === ".DS_Store") continue
      const ext = path.extname(ent.name)
      if (IMAGE_EXT.has(ext)) files.push(full)
    }
  }
  return files
}

function toOutputPath(inputFile) {
  const rel = path.relative(INPUT_ROOT, inputFile)
  const parsed = path.parse(rel)
  return path.join(OUTPUT_ROOT, parsed.dir, `${parsed.name}.webp`)
}

function main() {
  if (!fs.existsSync(SHARP_CLI)) {
    console.error("sharp-cli not found at", SHARP_CLI)
    console.error("Run: npm install")
    process.exit(1)
  }

  if (!fs.existsSync(INPUT_ROOT)) {
    console.error("Input folder missing:", INPUT_ROOT)
    process.exit(1)
  }

  fs.rmSync(OUTPUT_ROOT, { recursive: true, force: true })
  fs.mkdirSync(OUTPUT_ROOT, { recursive: true })

  const inputs = walk(INPUT_ROOT)
  console.log(`Optimizing ${inputs.length} images → ${OUTPUT_ROOT}`)

  let ok = 0
  let fail = 0

  for (const input of inputs) {
    const outFile = toOutputPath(input)
    fs.mkdirSync(path.dirname(outFile), { recursive: true })

    const r = spawnSync(
      process.execPath,
      [
        SHARP_CLI,
        "-i",
        input,
        "-o",
        outFile,
        "-mq70",
        "--",
        "resize",
        "1600",
        "--withoutEnlargement",
      ],
      { stdio: "ignore" },
    )

    if (r.status !== 0) {
      console.error("Failed:", input)
      fail++
    } else {
      ok++
      if (ok % 50 === 0) console.log(`  … ${ok} done`)
    }
  }

  console.log(`Done. ${ok} ok, ${fail} failed.`)
  if (fail > 0) process.exit(1)
}

main()
