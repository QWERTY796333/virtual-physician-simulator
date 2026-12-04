import { copyFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const outputDir = path.resolve('dist')
const routes = ['clinical', 'research', 'profile', 'model', 'art-prototype']

for (const route of routes) {
  const routeDir = path.join(outputDir, route)
  await mkdir(routeDir, { recursive: true })
  await copyFile(path.join(outputDir, 'index.html'), path.join(routeDir, 'index.html'))
}
