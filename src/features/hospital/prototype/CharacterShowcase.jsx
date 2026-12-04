import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { Box3, Vector3 } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { CHARACTER_ASSETS } from './prototypeConfig'

const HEIGHTS = {
  doctor: 1.86,
  nurse: 1.74,
  patient: 1.82,
  patientWoman: 1.74,
}

export function NormalizedCharacter({ asset, height, castShadow = true }) {
  const { scene } = useGLTF(asset)
  const model = useMemo(() => {
    const cloned = clone(scene)
    cloned.updateWorldMatrix(true, true)
    const bounds = new Box3().setFromObject(cloned)
    const size = bounds.getSize(new Vector3())
    const scale = height / size.y
    cloned.scale.setScalar(scale)
    cloned.position.set(
      -((bounds.min.x + bounds.max.x) / 2) * scale,
      -bounds.min.y * scale,
      -((bounds.min.z + bounds.max.z) / 2) * scale,
    )
    return cloned
  }, [height, scene])

  return <primitive object={model} castShadow={castShadow} receiveShadow />
}

export function CharacterShowcase({ type, position, rotation = [0, 0, 0], scale = 1 }) {
  return (
    <group name={`character-${type}`} position={position} rotation={rotation} scale={scale}>
      <NormalizedCharacter
        asset={CHARACTER_ASSETS[type]}
        height={HEIGHTS[type]}
        castShadow={type === 'doctor'}
      />
    </group>
  )
}

useGLTF.preload(CHARACTER_ASSETS.doctor)
useGLTF.preload(CHARACTER_ASSETS.nurse)
useGLTF.preload(CHARACTER_ASSETS.patient)
useGLTF.preload(CHARACTER_ASSETS.patientWoman)
