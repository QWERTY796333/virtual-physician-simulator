import { CAMERA_NPC_BLOCKERS, HALL_COLLIDERS, PLAYER_RADIUS } from './prototypeConfig.js'

const CAMERA_BLOCKERS = [...HALL_COLLIDERS, ...CAMERA_NPC_BLOCKERS]
const CAMERA_PADDING = 0.2
const CAMERA_SAMPLE_STEP = 0.08
const MIN_CAMERA_DISTANCE = 0.45

export function resolveCameraObstruction(origin, destination) {
  const dx = destination.x - origin.x
  const dy = destination.y - origin.y
  const dz = destination.z - origin.z
  const distance = Math.hypot(dx, dy, dz)
  if (distance <= 0) return 0

  const samples = Math.max(1, Math.ceil(distance / CAMERA_SAMPLE_STEP))
  for (let index = 1; index <= samples; index += 1) {
    const sampleDistance = (index / samples) * distance
    const x = origin.x + dx * (index / samples)
    const y = origin.y + dy * (index / samples)
    const z = origin.z + dz * (index / samples)

    for (const collider of CAMERA_BLOCKERS) {
      if (y > collider.height) continue
      if (collider.kind === 'circle') {
        const offsetX = x - collider.x
        const offsetZ = z - collider.z
        const radius = collider.radius + CAMERA_PADDING
        if (offsetX * offsetX + offsetZ * offsetZ <= radius * radius) {
          return Math.max(MIN_CAMERA_DISTANCE, sampleDistance - 0.16)
        }
      } else if (
        x >= collider.minX - CAMERA_PADDING &&
        x <= collider.maxX + CAMERA_PADDING &&
        z >= collider.minZ - CAMERA_PADDING &&
        z <= collider.maxZ + CAMERA_PADDING
      ) {
        return Math.max(MIN_CAMERA_DISTANCE, sampleDistance - 0.16)
      }
    }
  }

  return distance
}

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
