import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3 } from 'three'
import { NormalizedCharacter } from './CharacterShowcase'
import { CHARACTER_ASSETS } from './prototypeConfig'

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

const WALK_SPEED = 2.7

export function PlayerCharacter({ playerState }) {
  const group = useRef()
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
    const handleBlur = () => keys.current.clear()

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

    const smoothing = 1 - Math.exp(-delta * 10)
    velocity.current.lerp(desiredVelocity.current, smoothing)
    if (velocity.current.lengthSq() < 0.0001) velocity.current.set(0, 0, 0)

    group.current.position.addScaledVector(velocity.current, delta)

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
    playerState.current.moving = playerState.current.speed > 0.08
  })

  return (
    <group ref={group} position={playerState.current.position} rotation={[0, playerState.current.yaw, 0]}>
      <NormalizedCharacter asset={CHARACTER_ASSETS.doctor} height={1.86} />
    </group>
  )
}
