// convert-webp.mjs — run with: node scripts/convert-webp.mjs
import sharp from 'sharp'
import { readdir, stat, rename, unlink } from 'fs/promises'
import { join, extname, basename, dirname } from 'path'
import { existsSync } from 'fs'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const assetsDir = join(__dirname, '../public/assets')

async function getFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const e of entries) {
    const full = join(dir, e.name)
    if (e.isDirectory()) files.push(...await getFiles(full))
    else files.push(full)
  }
  return files
}

async function main() {
  const allFiles = await getFiles(assetsDir)
  const images = allFiles.filter(f => /\.(jpg|jpeg|png)$/i.test(f))
  
  console.log(`Found ${images.length} images to convert\n`)
  
  let totalBefore = 0, totalAfter = 0
  
  for (const src of images) {
    const beforeSize = (await stat(src)).size
    const webpPath = src.replace(/\.(jpg|jpeg|png)$/i, '.webp')
    
    // Skip if webp already exists and is newer
    if (existsSync(webpPath)) {
      const wStat = await stat(webpPath)
      const sStat = await stat(src)
      if (wStat.mtimeMs > sStat.mtimeMs) {
        console.log(`  SKIP  ${basename(src)} (webp already up to date)`)
        continue
      }
    }

    // Quality: 82 for photos, 90 for graphics (PNG)
    const quality = /\.png$/i.test(src) ? 88 : 82

    await sharp(src)
      .webp({ quality, effort: 4 })
      .toFile(webpPath)

    const afterSize = (await stat(webpPath)).size
    totalBefore += beforeSize
    totalAfter += afterSize

    const pct = Math.round((1 - afterSize / beforeSize) * 100)
    const kb_before = Math.round(beforeSize / 1024)
    const kb_after = Math.round(afterSize / 1024)
    console.log(`  ✓  ${basename(src).padEnd(38)} ${kb_before}KB → ${kb_after}KB  (${pct}% smaller)`)
  }

  const totalPct = Math.round((1 - totalAfter / totalBefore) * 100)
  console.log(`\nTotal: ${Math.round(totalBefore/1024)}KB → ${Math.round(totalAfter/1024)}KB (${totalPct}% saved)`)
  console.log('\nDone! Original files kept — update paths in code then delete originals.')
}

main().catch(console.error)
