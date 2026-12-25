import { discover } from './discovery.mjs'
import { readFile, appendFile } from 'node:fs/promises'
import { site } from '../site.mjs'
import sharp from 'sharp'

await sharp('public/og-image.svg').png().toFile('dist/og-image.png')
await discover({
  dir: 'dist',
  site,
  name: 'Synced Flow documentation',
  publisher: { name: 'Synced', url: 'https://syncedco.com' },
  image: 'og-image.png',
  docs: () => true,
  summary:
    'Install Synced Flow, configure a fluid CSS system and use its CLI, design tokens and native interface patterns.',
})
const notes = await readFile('public/llms.txt', 'utf8')
await appendFile('dist/llms.txt', notes.slice(notes.indexOf('## Common finish checklist')))
