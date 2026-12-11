// Gera os PNGs de public/<site>/ a partir de assets-b64/<site>/*.b64 (o repositório guarda as imagens como texto)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
const base = 'assets-b64'
if (existsSync(base)) for (const site of readdirSync(base)) {
  mkdirSync(`public/${site}`, { recursive: true })
  for (const f of readdirSync(`${base}/${site}`)) {
    writeFileSync(`public/${site}/${f.replace(/\.b64$/, '')}`, Buffer.from(readFileSync(`${base}/${site}/${f}`, 'utf8').trim(), 'base64'))
  }
}
