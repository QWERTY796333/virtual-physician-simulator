import { HALL_COLLIDERS, PLAYER_RADIUS } from './prototypeConfig.js'

export function resolveCollisions(position) {
  for (let pass = 0; pass < 3; pass += 1) {
    for (const collider of HALL_COLLIDERS) {
      if (collider.kind === 'circle') {
        const dx = position.x - collider.x
        const dz = position.z - collider.z
        const minDistance = PLAYER_RADIUS + collider.radius
        const distanceSq = dx * dx + dz * dz
        if (distanceSq >= minDistance * minDistance) continue
        if (distanceSq === 0) {
          position.x = collider.x + minDistance
          continue
        }
        const distance = Math.sqrt(distanceSq)
        const push = (minDistance - distance) / distance
        position.x += dx * push
        position.z += dz * push
        continue
      }

      const closestX = Math.max(collider.minX, Math.min(position.x, collider.maxX))
      const closestZ = Math.max(collider.minZ, Math.min(position.z, collider.maxZ))
      const dx = position.x - closestX
      const dz = position.z - closestZ
      const distanceSq = dx * dx + dz * dz
      if (distanceSq >= PLAYER_RADIUS * PLAYER_RADIUS) continue
      if (distanceSq > 0) {
        const distance = Math.sqrt(distanceSq)
        const push = (PLAYER_RADIUS - distance) / distance
        position.x += dx * push
        position.z += dz * push
        continue
      }

      const left = position.x - collider.minX
      const right = collider.maxX - position.x
      const front = position.z - collider.minZ
      const back = collider.maxZ - position.z
      const smallest = Math.min(left, right, front, back)
      if (smallest === left) position.x = collider.minX - PLAYER_RADIUS
      else if (smallest === right) position.x = collider.maxX + PLAYER_RADIUS
      else if (smallest === front) position.z = collider.minZ - PLAYER_RADIUS
      else position.z = collider.maxZ + PLAYER_RADIUS
    }
  }
}
