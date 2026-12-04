import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import {
  AnimationClip,
  MathUtils,
  Quaternion,
  QuaternionKeyframeTrack,
  Vector3,
} from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { CHARACTER_ASSETS } from './prototypeConfig'

function createIdleClip(bones, walkClip) {
  const times = [0, 1, 2, 3, 4]
  const tracks = []
  const upperBody = new Set([
    'LeftShoulder',
    'RightShoulder',
    'LeftArm',
    'RightArm',
    'LeftForeArm',
    'RightForeArm',
    'LeftHand',
    'RightHand',
  ])

  for (const track of walkClip.tracks) {
    if (!track.name.endsWith('.quaternion')) continue
    const [boneName] = track.name.split('.')
    const bone = bones.get(boneName)
    if (!bone) continue
    let idleQuaternion = bone.quaternion.clone()
    if (upperBody.has(boneName)) {
      const interpolant = track.createInterpolant(new Float32Array(4))
      const first = new Quaternion().fromArray(interpolant.evaluate(walkClip.duration * 0.25))
      const second = new Quaternion().fromArray(interpolant.evaluate(walkClip.duration * 0.75))
      idleQuaternion = first.slerp(second, 0.5)
    }
    const values = times.flatMap(() => idleQuaternion.toArray())
    tracks.push(new QuaternionKeyframeTrack(track.name, times, values))
  }

  const head = bones.get('Head')
  if (head) {
    const baseQuaternion = head.quaternion.clone()
    const values = times.flatMap((_, index) => {
      const angle = [0, 0.01, -0.008, 0.005, 0][index]
      return baseQuaternion.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), angle)).toArray()
    })
    tracks.push(new QuaternionKeyframeTrack('Head.quaternion', times, values))
  }

  return new AnimationClip('idle', 4, tracks)
}

function createAnimationController(model, walkClip) {
  const bones = new Map()
  model.traverse((object) => {
    if (object.isBone) bones.set(object.name, object)
  })

  const idleClip = createIdleClip(bones, walkClip)
  const idleTracks = new Map(idleClip.tracks.map((track) => [track.name, track]))
  const walkTracks = new Map(walkClip.tracks.map((track) => [track.name, track]))
  const trackNames = new Set([...idleTracks.keys(), ...walkTracks.keys()])
  const quaternionA = new Quaternion()
  const quaternionB = new Quaternion()
  const quaternionResult = new Quaternion()
  const hips = bones.get('Hips')
  const hipsBase = hips?.position.clone()
  const hipsWalkTrack = walkClip.tracks.find((track) => track.name === 'Hips.position')
  const hipsWalkInterpolant = hipsWalkTrack?.createInterpolant(new Float32Array(3))
  const hipsWalkValue = new Float32Array(3)
  const hipsWalkBaseY = hipsWalkInterpolant?.evaluate(0)[1]

  const compiledTracks = [...trackNames]
    .filter((name) => name.endsWith('.quaternion'))
    .map((name) => {
      const [boneName] = name.split('.')
      const bone = bones.get(boneName)
      const idleTrack = idleTracks.get(name)
      const walkTrack = walkTracks.get(name)
      return {
        bone,
        rest: bone.quaternion.clone(),
        idleInterpolant: idleTrack?.createInterpolant(new Float32Array(4)),
        walkInterpolant: walkTrack?.createInterpolant(new Float32Array(4)),
        idleValue: new Float32Array(4),
        walkValue: new Float32Array(4),
      }
    })

  const state = { idleTime: 0, walkTime: 0, blend: 0 }

  const update = (delta, moving, speed) => {
    const frameDelta = Math.min(delta, 0.05)
    state.idleTime = (state.idleTime + frameDelta) % idleClip.duration
    const timeScale = MathUtils.clamp(speed / 1.5, 0, 1.4)
    if (moving || state.blend > 0.001) {
      state.walkTime = (state.walkTime + frameDelta * timeScale) % walkClip.duration
    }
    state.blend += ((moving ? 1 : 0) - state.blend) * (1 - Math.exp(-frameDelta * 10))
    if (!moving && state.blend < 0.001) {
      state.blend = 0
      state.walkTime = 0
    }

    for (const track of compiledTracks) {
      if (track.idleInterpolant) track.idleValue.set(track.idleInterpolant.evaluate(state.idleTime))
      else track.rest.toArray(track.idleValue)
      if (track.walkInterpolant) track.walkValue.set(track.walkInterpolant.evaluate(state.walkTime))
      else track.rest.toArray(track.walkValue)

      quaternionA.fromArray(track.idleValue)
      quaternionB.fromArray(track.walkValue)
      quaternionResult.slerpQuaternions(quaternionA, quaternionB, state.blend)
      track.bone.quaternion.copy(quaternionResult)
    }

    if (hips && hipsBase) {
      const breath = Math.sin(state.idleTime * Math.PI / 2) * 0.008
      const sway = Math.sin(state.walkTime * Math.PI * 2) * 0.018 * state.blend
      let walkBob = 0
      if (hipsWalkInterpolant) {
        hipsWalkValue.set(hipsWalkInterpolant.evaluate(state.walkTime))
        walkBob = hipsWalkValue[1] - hipsWalkBaseY
      }
      hips.position.set(
        hipsBase.x + sway,
        hipsBase.y + walkBob * state.blend + breath * (1 - state.blend),
        hipsBase.z,
      )
    }
  }

  update(0, false, 0)
  return { update, state }
}

export function AnimatedDoctor({ playerState }) {
  const { scene, animations } = useGLTF(CHARACTER_ASSETS.doctorRigged)

  const model = useMemo(() => {
    const cloned = clone(scene)
    cloned.scale.setScalar(1.86 / 1.8)
    cloned.position.set(0, 0, 0)
    cloned.traverse((object) => {
      if (!object.isMesh) return
      object.castShadow = true
      object.receiveShadow = true
      object.frustumCulled = false
    })
    return cloned
  }, [scene])

  const animation = useMemo(() => {
    const walkClip = animations.find((clip) => clip.name.toLowerCase() === 'walk')
    return createAnimationController(model, walkClip)
  }, [animations, model])

  useFrame((_, delta) => {
    animation.update(delta, playerState.current.moving, playerState.current.speed)
  })

  return <primitive object={model} castShadow receiveShadow />
}

useGLTF.preload(CHARACTER_ASSETS.doctorRigged)
