import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { unzipSync } from 'fflate'

// V projektu ostaneta samo paketa H5P. Vite pripravi predvajalnik in njuno vsebino.
const publicDir = 'node_modules/.is1'
cpSync('node_modules/h5p-standalone/dist', publicDir + '/player', { recursive: true })

for (const name of ['video', 'kviz']) {
  const files = unzipSync(readFileSync('gradivo/' + name + '.h5p'))
  for (const [path, data] of Object.entries(files)) {
    if (path.endsWith('/') || path.includes('..')) continue
    const file = join(publicDir, name, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, data)
  }
}

export default { publicDir, base: './' }
