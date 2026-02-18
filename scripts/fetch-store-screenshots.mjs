#!/usr/bin/env node
/**
 * Fetches the first app screenshot from Play Store and/or App Store
 * using google-play-scraper and app-store-scraper, then saves to
 * public/projects/{projectId}.jpg for the portfolio.
 *
 * Run: node scripts/fetch-store-screenshots.mjs
 * Requires: npm install google-play-scraper app-store-scraper
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECTS_DIR = path.join(__dirname, '..', 'public', 'projects')

const PROJECTS = [
  { id: 'blayzz', playStoreId: 'com.premiumtrust.blayzz', appStoreId: '6469538525' },
  { id: 'premiumtrust-mobile', playStoreId: 'com.ptb.mobile', appStoreId: '1645438315' },
  { id: 'atlas-digital', playStoreId: 'com.addosser.atlas', appStoreId: '1666908814' },
  { id: 'addosser-mfb', playStoreId: null, appStoreId: '1274506772' },
  { id: 'agapemate', playStoreId: 'com.saltech.agape_mate', appStoreId: '6503710005' },
  { id: 'innovastra-onecare', playStoreId: 'com.psplink.myonecare', appStoreId: '6478546775' },
  { id: 'partywithme', playStoreId: 'com.saltech.partywithme', appStoreId: '6740833767' },
]

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

async function downloadImage(url, filepath) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36' },
  })
  if (!res.ok) throw new Error(`Download failed ${res.status}: ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const isPng = buf.length >= 8 && buf.subarray(0, 8).equals(PNG_SIGNATURE)
  const ext = isPng ? 'png' : 'jpg'
  const outPath = filepath.replace(/\.(jpg|png)$/, `.${ext}`)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, buf)
  return outPath
}

async function main() {
  let gplay
  let appStore
  try {
    const gplayMod = await import('google-play-scraper')
    gplay = gplayMod.default ?? gplayMod
    const appStoreMod = await import('app-store-scraper')
    appStore = appStoreMod.default ?? appStoreMod
  } catch (e) {
    console.error('Missing packages. Run: npm install google-play-scraper app-store-scraper')
    process.exit(1)
  }

  console.log('Fetching store screenshots...\n')
  const results = []

  for (const proj of PROJECTS) {
    let imageUrl = null
    let source = null

    if (proj.playStoreId) {
      try {
        const detail = await gplay.app({ appId: proj.playStoreId, country: 'us' })
        if (detail.screenshots && detail.screenshots.length > 0) {
          imageUrl = detail.screenshots[0]
          source = 'play'
        }
      } catch (e) {
        console.warn(`  [${proj.id}] Play Store:`, e.message)
      }
    }

    if (!imageUrl && proj.appStoreId) {
      try {
        const detail = await appStore.app({ id: proj.appStoreId, country: 'us' })
        if (detail.screenshots && detail.screenshots.length > 0) {
          imageUrl = detail.screenshots[0]
          source = source ? 'both' : 'app'
        }
      } catch (e) {
        console.warn(`  [${proj.id}] App Store:`, e.message)
      }
    }

    if (imageUrl) {
      const filepath = path.join(PROJECTS_DIR, `${proj.id}.jpg`)
      const outPath = await downloadImage(imageUrl, filepath)
      const ext = path.extname(outPath).slice(1)
      const relativePath = `/projects/${proj.id}.${ext}`
      results.push({ id: proj.id, path: relativePath, source })
      console.log(`  ✓ ${proj.id} (${source}) -> public${path.sep}projects${path.sep}${proj.id}.${ext}`)
    } else {
      console.log(`  ✗ ${proj.id} (no screenshot found)`)
    }
  }

  if (results.length > 0) {
    console.log('\nAdd or update in src/data/content.ts for each project:')
    results.forEach((r) => console.log(`  image: '${r.path}',  // ${r.id}`))
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
