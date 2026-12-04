import { Component, Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  AdaptiveDpr,
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei'
import { Vector3 } from 'three'
import { HallPrototype } from './HallPrototype'
import { PlayerCharacter } from './PlayerCharacter'
import { resolveCameraObstruction } from './collision'
import { CAMERA_PRESETS } from './prototypeConfig'

function ObservationCamera({ preset }) {
  const controls = useRef()
  const { camera } = useThree()
  const destination = useRef(new Vector3(...preset.position))
  const target = useRef(new Vector3(...preset.target))
  const destinationFov = useRef(preset.fov)
  const moving = useRef(true)

  useEffect(() => {
    destination.current.set(...preset.position)
    target.current.set(...preset.target)
    destinationFov.current = preset.fov
    moving.current = true
  }, [preset])

  useFrame((_, delta) => {
    if (!moving.current || !controls.current) return
    const smoothing = 1 - Math.exp(-delta * 4.5)
    camera.position.lerp(destination.current, smoothing)
    controls.current.target.lerp(target.current, smoothing)
    if (Math.abs(camera.fov - destinationFov.current) > 0.01) {
      camera.fov += (destinationFov.current - camera.fov) * smoothing
      camera.updateProjectionMatrix()
    }
    controls.current.update()
    if (
      camera.position.distanceTo(destination.current) < 0.015 &&
      controls.current.target.distanceTo(target.current) < 0.015
    ) {
      moving.current = false
    }
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={preset.target}
      enableDamping
      dampingFactor={0.065}
      minDistance={5}
      maxDistance={38}
      minPolarAngle={0.35}
      maxPolarAngle={Math.PI / 2.08}
      enablePan
      panSpeed={0.55}
      rotateSpeed={0.55}
      zoomSpeed={0.75}
      onStart={() => {
        moving.current = false
      }}
    />
  )
}

function ThirdPersonCamera({ playerState, onPointerLockChange }) {
  const { camera, gl } = useThree()
  const yaw = useRef(playerState.current.yaw + Math.PI)
  const pitch = useRef(0.28)
  const desiredDistance = useRef(4.2)
  const currentDistance = useRef(4.2)
  const target = useRef(new Vector3())
  const desiredCamera = useRef(new Vector3())
  const safeDistanceDebug = useRef(Infinity)
  const avoidanceYaw = useRef(0)
  const locked = useRef(false)

  useEffect(() => {
    const canvas = gl.domElement
    target.current.copy(playerState.current.position).add(new Vector3(0, 1.25, 0))

    const requestLock = () => {
      if (document.pointerLockElement !== canvas) canvas.requestPointerLock?.()
    }
    const handlePointerLockChange = () => {
      locked.current = document.pointerLockElement === canvas
      onPointerLockChange?.(locked.current)
    }
    const handleMouseMove = (event) => {
      if (!locked.current) return
      yaw.current -= event.movementX * 0.0025
      pitch.current = Math.max(-0.05, Math.min(0.85, pitch.current + event.movementY * 0.002))
    }
    const handleWheel = (event) => {
      event.preventDefault()
      desiredDistance.current = Math.max(2.2, Math.min(6, desiredDistance.current + event.deltaY * 0.003))
    }

    canvas.addEventListener('click', requestLock)
    canvas.addEventListener('wheel', handleWheel, { passive: false })
    document.addEventListener('pointerlockchange', handlePointerLockChange)
    document.addEventListener('mousemove', handleMouseMove)

    if (import.meta.env.DEV) {
      window.__VPS_CAMERA__ = {
        setView: ({ yaw: nextYaw = yaw.current, pitch: nextPitch = pitch.current, distance = desiredDistance.current } = {}) => {
          yaw.current = nextYaw
          pitch.current = Math.max(-0.05, Math.min(0.85, nextPitch))
          desiredDistance.current = Math.max(2.2, Math.min(6, distance))
        },
        getView: () => ({
          distance: currentDistance.current,
          desiredDistance: desiredDistance.current,
          safeDistance: safeDistanceDebug.current,
          target: target.current.toArray(),
        }),
      }
    }

    return () => {
      canvas.removeEventListener('click', requestLock)
      canvas.removeEventListener('wheel', handleWheel)
      document.removeEventListener('pointerlockchange', handlePointerLockChange)
      document.removeEventListener('mousemove', handleMouseMove)
      if (document.pointerLockElement === canvas) document.exitPointerLock?.()
      if (import.meta.env.DEV) delete window.__VPS_CAMERA__
    }
  }, [gl, onPointerLockChange, playerState])

  useFrame((_, delta) => {
    const frameDelta = Math.min(delta, 0.05)
    const follow = 1 - Math.exp(-frameDelta * 14)
    target.current.x += (playerState.current.position.x - target.current.x) * follow
    target.current.y += (playerState.current.position.y + 1.25 - target.current.y) * follow
    target.current.z += (playerState.current.position.z - target.current.z) * follow

    const horizontalDistance = Math.cos(pitch.current) * desiredDistance.current
    const candidateOffsets = [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.57, -1.57, Math.PI]
    let bestOffset = 0
    let bestScore = -Infinity
    for (const offset of candidateOffsets) {
      const candidateYaw = yaw.current + offset
      desiredCamera.current.set(
        target.current.x + Math.sin(candidateYaw) * horizontalDistance,
        target.current.y + Math.sin(pitch.current) * desiredDistance.current,
        target.current.z + Math.cos(candidateYaw) * horizontalDistance,
      )
      const candidateSafeDistance = resolveCameraObstruction(target.current, desiredCamera.current)
      const score = candidateSafeDistance - Math.abs(offset) * 0.35
      if (score > bestScore) {
        bestScore = score
        bestOffset = offset
      }
    }
    avoidanceYaw.current += (bestOffset - avoidanceYaw.current) * (1 - Math.exp(-frameDelta * 12))

    const cameraYaw = yaw.current + avoidanceYaw.current
    desiredCamera.current.set(
      target.current.x + Math.sin(cameraYaw) * horizontalDistance,
      target.current.y + Math.sin(pitch.current) * desiredDistance.current,
      target.current.z + Math.cos(cameraYaw) * horizontalDistance,
    )

    const safeDistance = resolveCameraObstruction(target.current, desiredCamera.current)
    safeDistanceDebug.current = safeDistance
    if (safeDistance < currentDistance.current) currentDistance.current = safeDistance
    else currentDistance.current += (desiredDistance.current - currentDistance.current) * (1 - Math.exp(-frameDelta * 4.5))
    currentDistance.current = Math.min(currentDistance.current, safeDistance)

    const actualHorizontalDistance = Math.cos(pitch.current) * currentDistance.current
    camera.position.set(
      target.current.x + Math.sin(cameraYaw) * actualHorizontalDistance,
      target.current.y + Math.sin(pitch.current) * currentDistance.current,
      target.current.z + Math.cos(cameraYaw) * actualHorizontalDistance,
    )
    camera.lookAt(target.current)

    if (Math.abs(camera.fov - 55) > 0.01) {
      camera.fov += (55 - camera.fov) * (1 - Math.exp(-frameDelta * 6))
      camera.updateProjectionMatrix()
    }
  })

  return null
}

function CameraRig({ preset, exploring, playerState, onPointerLockChange }) {
  return exploring
    ? <ThirdPersonCamera playerState={playerState} onPointerLockChange={onPointerLockChange} />
    : <ObservationCamera preset={preset} />
}

function StudioLighting() {
  return (
    <>
      <color attach="background" args={['#71858a']} />
      <ambientLight intensity={0.38} color="#dce8e4" />
      <hemisphereLight args={['#b9d2d3', '#4b463d', 0.66]} />
      <directionalLight
        position={[12, 14, 8]}
        intensity={1.42}
        color="#ffd7ad"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-bias={-0.0002}
      />
      <directionalLight position={[-12, 7, -8]} intensity={0.55} color="#9fc5cf" />
      <spotLight position={[0, 6.1, 1.5]} intensity={38} angle={0.82} penumbra={1} distance={18} color="#ffe4bd" />
      <spotLight position={[-7, 5.8, 2]} intensity={24} angle={0.75} penumbra={1} distance={14} color="#ffe8c9" />
      <spotLight position={[7, 5.8, 2]} intensity={24} angle={0.75} penumbra={1} distance={14} color="#ffe8c9" />
      <Environment resolution={128}>
        <color attach="background" args={['#71858a']} />
        <Lightformer form="rect" intensity={2.2} position={[0, 9, 4]} scale={[16, 7, 1]} target={[0, 0, 0]} color="#ffe6c4" />
        <Lightformer form="rect" intensity={1.25} position={[-10, 5, -4]} rotation={[0, Math.PI / 2, 0]} scale={[10, 5, 1]} color="#b7d8dd" />
        <Lightformer form="rect" intensity={1.0} position={[10, 4, -6]} rotation={[0, -Math.PI / 2, 0]} scale={[8, 4, 1]} color="#c5dadd" />
      </Environment>
    </>
  )
}

function SceneReady({ onReady }) {
  const reported = useRef(false)
  useFrame(() => {
    if (reported.current) return
    reported.current = true
    onReady()
  })
  return null
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="prototype-error" role="alert">
          <strong>3D 场景未能加载</strong>
          <span>请确认浏览器已启用 WebGL，并刷新页面重试。</span>
          <button type="button" onClick={() => window.location.reload()}>重新加载</button>
        </div>
      )
    }
    return this.props.children
  }
}

export function PrototypeScene({ preset, mode = 'observe', onReady, onInteractionChange, onPointerLockChange }) {
  const exploring = mode === 'explore'
  const playerState = useRef({
    position: new Vector3(0.15, 0, 6.5),
    yaw: Math.PI,
    speed: 0,
    moving: false,
  })

  return (
    <div className="prototype-canvas-wrap">
      <SceneErrorBoundary>
        <Canvas
          shadows="percentage"
          dpr={[1, 1.5]}
          camera={{ position: CAMERA_PRESETS[0].position, fov: 42, near: 0.1, far: 100 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
          onCreated={({ gl }) => {
            gl.setClearColor('#71858a')
            gl.toneMappingExposure = 0.92
          }}
          fallback={<div className="prototype-error">当前浏览器不支持 WebGL。</div>}
        >
          <Suspense fallback={null}>
            <StudioLighting />
            <HallPrototype showStaticDoctor={!exploring} />
            {exploring && <PlayerCharacter playerState={playerState} onInteractionChange={onInteractionChange} />}
            <SceneReady onReady={onReady} />
            {!exploring && (
              <ContactShadows
                position={[0, 0.015, 0]}
                opacity={0.32}
                scale={30}
                blur={2.4}
                far={8}
                resolution={512}
                frames={1}
                color="#314844"
              />
            )}
            <CameraRig preset={preset} exploring={exploring} playerState={playerState} onPointerLockChange={onPointerLockChange} />
            <AdaptiveDpr pixelated />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
