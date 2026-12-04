import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { AnimatedDoctor } from './AnimatedDoctor'
import { resolveCollisions } from './collision'
import { INTERACTION_POINTS, PLAYER_RADIUS } from './prototypeConfig'

const MOVEMENT_KEYS = new Set([
  'w',
  'a',
  's',
  'd',
  'arrowup',
  'arrowdown',
  'arrowleft',
  'arrowright',
])

const WALK_SPEED = 1.65
const START_MOVING_SPEED = 0.12
const STOP_MOVING_SPEED = 0.05

export function PlayerCharacter({ playerState, onInteractionChange }) {
  const group = useRef()
  const activeInteraction = useRef(null)
  const interactionCallback = useRef(onInteractionChange)
  const velocity = useRef(new Vector3())
  const keys = useRef(new Set())
  const { camera } = useThree()
  const forward = useRef(new Vector3())
  const right = useRef(new Vector3())
  const direction = useRef(new Vector3())
  const desiredVelocity = useRef(new Vector3())
  const worldUp = useRef(new Vector3(0, 1, 0))

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase()
      if (!MOVEMENT_KEYS.has(key)) return
      event.preventDefault()
      keys.current.add(key)
    }
    const handleKeyUp = (event) => {
      const key = event.key.toLowerCase()
      if (!MOVEMENT_KEYS.has(key)) return
      keys.current.delete(key)
    }
    const handleBlur = () => {
      keys.current.clear()
    }

    window.addEventListener('keydown', handleKeyDown, { passive: false })
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
      keys.current.clear()
      velocity.current.set(0, 0, 0)
    }
  }, [])

  useEffect(() => {
    interactionCallback.current = onInteractionChange
  }, [onInteractionChange])

  useEffect(() => {
    if (!import.meta.env.DEV) return undefined
    window.__VPS_PLAYER__ = {
      setPosition: (x, z, yaw = group.current?.rotation.y ?? playerState.current.yaw) => {
        if (!group.current) return
        group.current.position.set(x, 0, z)
        group.current.rotation.y = yaw
        velocity.current.set(0, 0, 0)
        playerState.current.position.copy(group.current.position)
        playerState.current.yaw = yaw
        playerState.current.speed = 0
        playerState.current.moving = false
      },
    }
    return () => {
      delete window.__VPS_PLAYER__
    }
  }, [playerState])

  useFrame((_, delta) => {
    if (!group.current) return

    camera.getWorldDirection(forward.current)
    forward.current.y = 0
    forward.current.normalize()
    right.current.crossVectors(forward.current, worldUp.current).normalize()

    direction.current.set(0, 0, 0)
    if (keys.current.has('w') || keys.current.has('arrowup')) {
      direction.current.add(forward.current)
    }
    if (keys.current.has('s') || keys.current.has('arrowdown')) {
      direction.current.sub(forward.current)
    }
    if (keys.current.has('d') || keys.current.has('arrowright')) {
      direction.current.add(right.current)
    }
    if (keys.current.has('a') || keys.current.has('arrowleft')) {
      direction.current.sub(right.current)
    }

    if (direction.current.lengthSq() > 0) {
      direction.current.normalize()
      desiredVelocity.current.copy(direction.current).multiplyScalar(WALK_SPEED)
    } else {
      desiredVelocity.current.set(0, 0, 0)
    }

    const response = direction.current.lengthSq() > 0 ? 8 : 11
    const smoothing = 1 - Math.exp(-delta * response)
    velocity.current.lerp(desiredVelocity.current, smoothing)
    if (velocity.current.lengthSq() < 0.0001) velocity.current.set(0, 0, 0)

    const travelDistance = velocity.current.length() * delta
    const steps = Math.max(1, Math.ceil(travelDistance / (PLAYER_RADIUS * 0.8)))
    const stepDelta = delta / steps
    for (let step = 0; step < steps; step += 1) {
      group.current.position.addScaledVector(velocity.current, stepDelta)
      resolveCollisions(group.current.position)
    }

    if (direction.current.lengthSq() > 0) {
      const targetYaw = Math.atan2(direction.current.x, direction.current.z)
      const yawDelta = Math.atan2(
        Math.sin(targetYaw - group.current.rotation.y),
        Math.cos(targetYaw - group.current.rotation.y),
      )
      group.current.rotation.y += yawDelta * (1 - Math.exp(-delta * 13))
    }

    playerState.current.position.copy(group.current.position)
    playerState.current.yaw = group.current.rotation.y
    playerState.current.speed = velocity.current.length()
    if (playerState.current.moving) {
      if (playerState.current.speed < STOP_MOVING_SPEED) playerState.current.moving = false
    } else if (playerState.current.speed > START_MOVING_SPEED) {
      playerState.current.moving = true
    }

    let nearestInteraction = null
    let nearestDistance = Infinity
    for (const interaction of INTERACTION_POINTS) {
      const dx = group.current.position.x - interaction.position[0]
      const dz = group.current.position.z - interaction.position[2]
      const distance = Math.hypot(dx, dz)
      if (distance <= interaction.radius && distance < nearestDistance) {
        nearestInteraction = interaction
        nearestDistance = distance
      }
    }
    if (nearestInteraction !== activeInteraction.current) {
      activeInteraction.current = nearestInteraction
      interactionCallback.current?.(nearestInteraction)
    }
  })

  return (
    <group ref={group} position={playerState.current.position} rotation={[0, playerState.current.yaw, 0]}>
      <AnimatedDoctor playerState={playerState} />
    </group>
  )
}
