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

function ThirdPersonCamera({ playerState }) {
  const controls = useRef()
  const { camera } = useThree()
  const lastPlayerPosition = useRef(new Vector3())
  const cameraDestination = useRef(new Vector3())
  const targetDestination = useRef(new Vector3())
  const playerDelta = useRef(new Vector3())
  const entering = useRef(true)
  const targetOffset = useRef(new Vector3(0, 1.25, 0))
  const cameraOffset = useRef(new Vector3(0, 2.7, 3.8))

  useEffect(() => {
    lastPlayerPosition.current.copy(playerState.current.position)
    entering.current = true
  }, [playerState])

  useFrame((_, delta) => {
    if (!controls.current) return
    const smoothing = 1 - Math.exp(-delta * 5.5)

    if (entering.current) {
      cameraDestination.current.copy(playerState.current.position).add(cameraOffset.current)
      targetDestination.current.copy(playerState.current.position).add(targetOffset.current)
      camera.position.lerp(cameraDestination.current, smoothing)
      controls.current.target.lerp(targetDestination.current, smoothing)
      if (
        camera.position.distanceTo(cameraDestination.current) < 0.015 &&
        controls.current.target.distanceTo(targetDestination.current) < 0.015
      ) {
        entering.current = false
      }
    } else {
      playerDelta.current.subVectors(playerState.current.position, lastPlayerPosition.current)
      camera.position.add(playerDelta.current)
      controls.current.target.add(playerDelta.current)
    }

    lastPlayerPosition.current.copy(playerState.current.position)
    if (Math.abs(camera.fov - 55) > 0.01) {
      camera.fov += (55 - camera.fov) * smoothing
      camera.updateProjectionMatrix()
    }
    controls.current.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={playerState.current.position.clone().add(targetOffset.current).toArray()}
      enableDamping
      dampingFactor={0.075}
      minDistance={2.5}
      maxDistance={6.5}
      minPolarAngle={0.55}
      maxPolarAngle={1.45}
      enablePan={false}
      rotateSpeed={0.55}
      zoomSpeed={0.75}
      onStart={() => {
        entering.current = false
      }}
    />
  )
}

function CameraRig({ preset, exploring, playerState }) {
  return exploring
    ? <ThirdPersonCamera playerState={playerState} />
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

export function PrototypeScene({ preset, mode = 'observe', onReady, onInteractionChange }) {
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
            <CameraRig preset={preset} exploring={exploring} playerState={playerState} />
            <AdaptiveDpr pixelated />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
