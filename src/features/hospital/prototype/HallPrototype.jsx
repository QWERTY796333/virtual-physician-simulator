import { useEffect, useMemo } from 'react'
import { MeshReflectorMaterial, RoundedBox, useTexture } from '@react-three/drei'
import {
  CanvasTexture,
  Color,
  DoubleSide,
  PlaneGeometry,
  QuadraticBezierCurve3,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
} from 'three'
import { CharacterShowcase } from './CharacterShowcase'
import { TEXTURE_ASSETS } from './prototypeConfig'

const PALETTE = {
  wall: '#b9b7ae',
  wallWarm: '#a89d8c',
  stone: '#6f7b78',
  navy: '#17384b',
  teal: '#527f7b',
  wood: '#8b6848',
  metal: '#778589',
  darkMetal: '#394b50',
  seat: '#5f8581',
  leaf: '#365f4d',
}

function Rounded({ args, position, rotation, color, radius = 0.06, material, ...props }) {
  return (
    <RoundedBox
      args={args}
      position={position}
      rotation={rotation}
      radius={radius}
      smoothness={3}
      castShadow
      receiveShadow
      {...props}
    >
      {material ?? <meshStandardMaterial color={color} roughness={0.68} />}
    </RoundedBox>
  )
}

function WallSign({ text, subtext, position, rotation = [0, 0, 0], width = 3.2, dark = true }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 256
    const context = canvas.getContext('2d')
    context.fillStyle = dark ? PALETTE.navy : '#d8d6cd'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.fillStyle = dark ? '#f4f3ec' : PALETTE.navy
    context.font = '600 70px "Microsoft YaHei", "PingFang SC", sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(text, 512, subtext ? 102 : 128)
    if (subtext) {
      context.fillStyle = dark ? '#a9c8c4' : '#5f7378'
      context.font = '400 28px Inter, "Microsoft YaHei", sans-serif'
      context.fillText(subtext, 512, 182)
    }
    const map = new CanvasTexture(canvas)
    map.colorSpace = SRGBColorSpace
    map.anisotropy = 4
    return map
  }, [dark, subtext, text])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, width / 4]} />
      <meshBasicMaterial map={texture} toneMapped={false} side={DoubleSide} />
    </mesh>
  )
}

function Floor() {
  const textures = useTexture([
    TEXTURE_ASSETS.stone.color,
    TEXTURE_ASSETS.stone.normal,
    TEXTURE_ASSETS.stone.roughness,
  ])

  useEffect(() => {
    const [color, normal, roughness] = textures
    color.colorSpace = SRGBColorSpace
    for (const texture of textures) {
      texture.wrapS = RepeatWrapping
      texture.wrapT = RepeatWrapping
      texture.repeat.set(6, 5)
      texture.anisotropy = 4
    }
  }, [textures])

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
      <planeGeometry args={[28, 23]} />
      <MeshReflectorMaterial
        map={textures[0]}
        normalMap={textures[1]}
        roughnessMap={textures[2]}
        normalScale={[0.16, 0.16]}
        color="#65716e"
        metalness={0.56}
        roughness={0.36}
        resolution={256}
        blur={[280, 90]}
        mixBlur={0.9}
        mixStrength={0.52}
        depthScale={0.18}
        minDepthThreshold={0.35}
        maxDepthThreshold={1.35}
      />
    </mesh>
  )
}

function WoodInlay({ position, args, rotation = [0, 0, 0], color = '#9a7754' }) {
  const sourceTexture = useTexture(TEXTURE_ASSETS.wood.color)
  const width = args[0]
  const depth = args[2]
  const texture = useMemo(() => {
    const map = sourceTexture.clone()
    map.colorSpace = SRGBColorSpace
    map.wrapS = RepeatWrapping
    map.wrapT = RepeatWrapping
    map.repeat.set(width / 2, depth / 2)
    map.needsUpdate = true
    return map
  }, [sourceTexture, width, depth])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <mesh position={position} rotation={rotation} receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial map={texture} roughness={0.58} color={color} />
    </mesh>
  )
}

function Plant({ position, scale = 1 }) {
  const leaves = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => {
        const angle = index * 2.399
        const radius = 0.12 + (index % 6) * 0.065
        return {
          position: [Math.cos(angle) * radius, 0.82 + (index % 7) * 0.16, Math.sin(angle) * radius],
          rotation: [Math.sin(angle) * 0.65, angle, Math.cos(angle) * 0.7],
          scale: [0.16 + (index % 3) * 0.025, 0.42 + (index % 5) * 0.065, 0.055],
        }
      }),
    [],
  )

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.36, 0.29, 0.6, 32]} />
        <meshStandardMaterial color="#8d8b80" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.025, 8, 32]} />
        <meshStandardMaterial color="#a5a195" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.59, 0]}>
        <cylinderGeometry args={[0.31, 0.31, 0.035, 24]} />
        <meshStandardMaterial color="#3f382e" roughness={1} />
      </mesh>
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[0.026, 0.038, 0.9, 8]} />
        <meshStandardMaterial color="#4c5d43" roughness={0.92} />
      </mesh>
      {leaves.map((leaf, index) => (
        <mesh key={index} position={leaf.position} rotation={leaf.rotation} scale={leaf.scale} castShadow>
          <sphereGeometry args={[1, 16, 10]} />
          <meshStandardMaterial
            color={index % 4 === 0 ? '#5d8166' : index % 3 === 0 ? '#426c55' : PALETTE.leaf}
            roughness={0.78}
          />
        </mesh>
      ))}
    </group>
  )
}

function Chair({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <Rounded args={[0.68, 0.13, 0.64]} position={[0, 0.49, 0]} color={PALETTE.seat} radius={0.07} />
      <Rounded args={[0.7, 0.66, 0.09]} position={[0, 0.84, 0.29]} rotation={[-0.13, 0, 0]} color="#476d69" radius={0.08} />
      <Rounded args={[0.64, 0.56, 0.12]} position={[0, 0.84, 0.225]} rotation={[-0.13, 0, 0]} color={PALETTE.seat} radius={0.07} />
      {[-0.36, 0.36].map((x) => (
        <group key={x}>
          <Rounded args={[0.055, 0.07, 0.48]} position={[x, 0.72, 0.01]} color="#3f5658" radius={0.025} />
          <mesh position={[x, 0.6, 0.17]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.25, 8]} />
            <meshStandardMaterial color="#6f8183" metalness={0.72} roughness={0.32} />
          </mesh>
        </group>
      ))}
      {[-0.25, 0.25].map((x) =>
        [-0.21, 0.21].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.235, z]} rotation={[z * 0.18, 0, -x * 0.18]} castShadow>
            <cylinderGeometry args={[0.022, 0.026, 0.47, 10]} />
            <meshStandardMaterial color="#697b7e" metalness={0.78} roughness={0.3} />
          </mesh>
        )),
      )}
      <mesh position={[0, 0.17, 0]} castShadow>
        <boxGeometry args={[0.54, 0.035, 0.04]} />
        <meshStandardMaterial color="#697b7e" metalness={0.78} roughness={0.3} />
      </mesh>
    </group>
  )
}

function WaitingZone({ side }) {
  const x = side * 7.2
  return (
    <group>
      <WoodInlay position={[x, 0.005, 1.5]} args={[3.7, 0.025, 6.2]} color="#8d6d4e" />
      {[0, 1.7, 3.4].map((z) =>
        [-0.76, 0.76].map((offset) => (
          <Chair key={`${z}-${offset}`} position={[x + offset, 0, z]} rotation={[0, side * -Math.PI / 2, 0]} />
        )),
      )}
      <Rounded args={[0.66, 0.1, 1.65]} position={[x + side * 1.35, 0.52, 1.7]} color="#9b7b58" radius={0.05} />
      <mesh position={[x + side * 1.35, 0.26, 1.7]} castShadow>
        <cylinderGeometry args={[0.055, 0.11, 0.5, 12]} />
        <meshStandardMaterial color={PALETTE.darkMetal} metalness={0.6} roughness={0.42} />
      </mesh>
    </group>
  )
}

function ReceptionDesk() {
  const segments = Array.from({ length: 13 }, (_, index) => {
    const angle = -0.58 + (index / 12) * 1.16
    return {
      angle,
      x: Math.sin(angle) * 4.15,
      z: -2.85 + Math.cos(angle) * 1.5,
    }
  })

  return (
    <group>
      {segments.map(({ angle, x, z }, index) => (
        <group key={index} position={[x, 0, z]} rotation={[0, angle, 0]}>
          <Rounded args={[0.7, 1.02, 1.28]} position={[0, 0.51, 0]} color="#5e5549" radius={0.08} />
          <Rounded args={[0.74, 0.14, 1.4]} position={[0, 1.08, 0]} color="#d8d4c9" radius={0.055} />
          <Rounded args={[0.56, 0.76, 0.055]} position={[0, 0.55, 0.66]} color="#9a7451" radius={0.025} />
          {[-0.18, 0, 0.18].map((slatX) => (
            <mesh key={slatX} position={[slatX, 0.55, 0.695]} castShadow>
              <boxGeometry args={[0.035, 0.74, 0.025]} />
              <meshStandardMaterial color="#6f5138" roughness={0.62} />
            </mesh>
          ))}
          <mesh position={[0, 0.12, 0.55]}>
            <boxGeometry args={[0.5, 0.025, 0.03]} />
            <meshBasicMaterial color="#e7c99d" toneMapped={false} />
          </mesh>
        </group>
      ))}
      <Rounded args={[4.8, 0.82, 0.72]} position={[0, 0.41, -4.15]} color="#8d8578" radius={0.06} />
      <Rounded args={[4.95, 0.11, 0.86]} position={[0, 0.87, -4.15]} color="#cfcbc0" radius={0.04} />
      <group position={[-1.55, 1.18, -1.75]} rotation={[-0.18, 0.1, 0]}>
        <Rounded args={[0.58, 0.36, 0.045]} color="#203842" radius={0.025} />
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.035, 0.06, 0.16, 10]} />
          <meshStandardMaterial color="#4e6368" metalness={0.6} roughness={0.35} />
        </mesh>
      </group>
      <Rounded args={[0.28, 0.05, 0.2]} position={[0.65, 1.18, -1.62]} color="#d7d3c8" radius={0.02} />
    </group>
  )
}

function DepartmentDoor({ position, label, sublabel, rotation = [0, 0, 0], accent = PALETTE.teal }) {
  return (
    <group position={position} rotation={rotation}>
      <Rounded args={[3.5, 4.25, 0.18]} position={[0, 2.12, 0]} color="#7d8988" radius={0.04} />
      <Rounded args={[3.08, 3.65, 0.12]} position={[0, 1.86, 0.13]} color="#405b62" radius={0.035} />
      <mesh position={[0, 2.05, 0.205]}>
        <planeGeometry args={[2.7, 2.95]} />
        <meshPhysicalMaterial color="#9dbfc2" transparent opacity={0.3} roughness={0.08} metalness={0.08} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.85, 0.23]}>
        <boxGeometry args={[0.055, 3.1, 0.05]} />
        <meshStandardMaterial color="#b9c4c1" metalness={0.65} roughness={0.28} />
      </mesh>
      {[-0.16, 0.16].map((x) => (
        <mesh key={x} position={[x, 1.55, 0.28]}>
          <boxGeometry args={[0.04, 0.52, 0.055]} />
          <meshStandardMaterial color="#d1d8d4" metalness={0.75} roughness={0.25} />
        </mesh>
      ))}
      <WallSign text={label} subtext={sublabel} position={[0, 4.55, 0.16]} width={3.25} />
      <Rounded args={[3.55, 0.07, 0.22]} position={[0, 4.12, 0.2]} color={accent} radius={0.018} />
      <Rounded args={[3.2, 0.035, 0.46]} position={[0, 0.018, 0.27]} color="#8d9997" radius={0.012} />
    </group>
  )
}

function CeilingRib({ z }) {
  const curve = useMemo(
    () => new QuadraticBezierCurve3(new Vector3(-13.6, 6.72, z), new Vector3(0, 5.58, z), new Vector3(13.6, 6.72, z)),
    [z],
  )
  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 48, 0.055, 8, false]} />
        <meshStandardMaterial color="#566467" metalness={0.68} roughness={0.38} />
      </mesh>
      <mesh position={[0, -0.075, 0]}>
        <tubeGeometry args={[curve, 48, 0.016, 6, false]} />
        <meshBasicMaterial color="#f4dfbd" toneMapped={false} />
      </mesh>
    </group>
  )
}

function Column({ x, z }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 3.15, 0]} scale={[1, 1, 0.72]} castShadow receiveShadow>
        <cylinderGeometry args={[0.27, 0.31, 6.3, 24]} />
        <meshStandardMaterial color="#7d8987" metalness={0.48} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.11, 0]} scale={[1, 1, 0.72]}>
        <cylinderGeometry args={[0.34, 0.34, 0.22, 24]} />
        <meshStandardMaterial color="#4e5f61" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.05, 0]} scale={[1, 1, 0.72]}>
        <cylinderGeometry args={[0.282, 0.282, 1.9, 24]} />
        <meshStandardMaterial color="#8b6c4e" roughness={0.62} />
      </mesh>
    </group>
  )
}

function GlassWall({ side }) {
  const x = side * 13.85
  const panels = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]
  return (
    <group>
      <Rounded args={[0.28, 1.15, 21.5]} position={[x, 0.575, 0]} color="#958a78" radius={0.025} />
      <mesh position={[x, 3.75, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[21, 5.1]} />
        <meshPhysicalMaterial color="#8fb2b8" transparent opacity={0.2} roughness={0.06} metalness={0.12} side={DoubleSide} depthWrite={false} />
      </mesh>
      {panels.map((z) => (
        <mesh key={z} position={[x, 3.75, z]}>
          <boxGeometry args={[0.075, 5.2, 0.075]} />
          <meshStandardMaterial color="#40565b" metalness={0.72} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[x, 3.7, 0]}>
        <boxGeometry args={[0.08, 0.075, 21]} />
        <meshStandardMaterial color="#40565b" metalness={0.72} roughness={0.3} />
      </mesh>
      <mesh position={[side * 16.2, 4.2, 0]} rotation={[0, side * -Math.PI / 2, 0]}>
        <planeGeometry args={[34, 14]} />
        <meshBasicMaterial color="#395560" />
      </mesh>
      {[-8, -2, 4, 9].map((z, index) => (
        <mesh key={z} position={[side * (18 + index * 0.5), 2.4, z]}>
          <boxGeometry args={[1.2, 4.8 + index, 3.2]} />
          <meshStandardMaterial color={index % 2 ? '#2d4650' : '#334f59'} roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function DirectoryScreen() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 768
    const context = canvas.getContext('2d')
    context.fillStyle = '#17384b'
    context.fillRect(0, 0, 512, 768)
    context.fillStyle = '#dce8e3'
    context.font = '600 42px "Microsoft YaHei", sans-serif'
    context.fillText('1F  门诊大厅', 42, 82)
    context.fillStyle = '#77a7a1'
    context.fillRect(42, 110, 428, 3)
    context.font = '400 27px "Microsoft YaHei", sans-serif'
    const rows = ['门诊科室      ←', '接待中心      ↑', '科研中心      →', '医生办公室    →', '住院部        即将开放']
    rows.forEach((row, index) => {
      context.fillStyle = index === 4 ? '#80999b' : '#dce8e3'
      context.fillText(row, 42, 180 + index * 66)
    })
    context.strokeStyle = '#42636b'
    context.lineWidth = 8
    context.strokeRect(70, 560, 372, 120)
    context.beginPath()
    context.moveTo(256, 560)
    context.lineTo(256, 680)
    context.moveTo(70, 620)
    context.lineTo(442, 620)
    context.stroke()
    context.fillStyle = '#77a7a1'
    context.beginPath()
    context.arc(256, 620, 12, 0, Math.PI * 2)
    context.fill()
    const map = new CanvasTexture(canvas)
    map.colorSpace = SRGBColorSpace
    return map
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <mesh position={[0, 1.35, 0.185]} rotation={[-0.12, 0, 0]}>
      <planeGeometry args={[0.78, 1.17]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  )
}

function InfoKiosk() {
  return (
    <group position={[10.6, 0, 6.5]} rotation={[0, -0.5, 0]}>
      <Rounded args={[0.98, 1.62, 0.24]} position={[0, 0.88, 0]} rotation={[-0.08, 0, 0]} color="#d0cec4" radius={0.06} />
      <Rounded args={[0.86, 1.28, 0.045]} position={[0, 1.22, 0.15]} rotation={[-0.12, 0, 0]} color="#17384b" radius={0.035} />
      <DirectoryScreen />
      <Rounded args={[0.7, 0.08, 0.5]} position={[0, 0.06, 0]} color="#4b5e61" radius={0.025} />
    </group>
  )
}

function MedicalCart() {
  return (
    <group position={[-10.7, 0, -5.5]} rotation={[0, 0.35, 0]}>
      <Rounded args={[1.05, 0.1, 0.66]} position={[0, 0.9, 0]} color="#b8c2be" radius={0.035} />
      <Rounded args={[1.05, 0.09, 0.66]} position={[0, 0.4, 0]} color="#9fadaa" radius={0.03} />
      {[-0.43, 0.43].map((x) =>
        [-0.24, 0.24].map((z) => (
          <group key={`${x}-${z}`}>
            <mesh position={[x, 0.49, z]}>
              <cylinderGeometry args={[0.022, 0.022, 0.78, 8]} />
              <meshStandardMaterial color="#6d8184" metalness={0.72} roughness={0.28} />
            </mesh>
            <mesh position={[x, 0.095, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.095, 0.095, 0.05, 16]} />
              <meshStandardMaterial color="#35474b" roughness={0.72} />
            </mesh>
          </group>
        )),
      )}
      <Rounded args={[0.32, 0.17, 0.24]} position={[-0.24, 1.03, 0]} color="#5f8581" radius={0.035} />
      <Rounded args={[0.3, 0.09, 0.21]} position={[0.25, 1.0, 0]} color="#e0dfd6" radius={0.02} />
    </group>
  )
}

function Ceiling() {
  const vault = useMemo(() => {
    const geometry = new PlaneGeometry(28, 23, 32, 1)
    geometry.rotateX(Math.PI / 2)
    const positions = geometry.attributes.position
    for (let index = 0; index < positions.count; index += 1) {
      const x = positions.getX(index)
      positions.setY(index, 6.15 + 0.003 * x * x)
    }
    geometry.computeVertexNormals()
    return geometry
  }, [])

  useEffect(() => () => vault.dispose(), [vault])

  return (
    <group>
      <mesh geometry={vault}>
        <meshStandardMaterial color="#687575" roughness={0.9} />
      </mesh>
      {[-6, 0, 6].map((z) => (
        <CeilingRib key={z} z={z} />
      ))}
      {[-5.5, 5.5].map((x) => (
        <group key={x}>
          <Rounded args={[0.16, 0.12, 16.5]} position={[x, 6.27, -0.2]} color="#43565a" radius={0.025} />
          <mesh position={[x, 6.19, -0.2]}>
            <boxGeometry args={[0.055, 0.02, 16.2]} />
            <meshBasicMaterial color="#f2d7ad" toneMapped={false} />
          </mesh>
        </group>
      ))}
      {[-9.2, 9.2].map((x) => (
        <group key={x}>
          {Array.from({ length: 20 }, (_, index) => (
            <mesh key={index} position={[x, 6.4, -6.8 + index * 0.72]} castShadow>
              <boxGeometry args={[3.1, 0.08, 0.09]} />
              <meshStandardMaterial color="#7d6148" roughness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
      <Rounded args={[28, 0.28, 0.24]} position={[0, 6.72, -10.45]} color="#4c5e61" radius={0.025} />
      <Rounded args={[0.24, 0.28, 22]} position={[-13.65, 6.72, 0]} color="#4c5e61" radius={0.025} />
      <Rounded args={[0.24, 0.28, 22]} position={[13.65, 6.72, 0]} color="#4c5e61" radius={0.025} />
    </group>
  )
}

export function HallPrototype({ showStaticDoctor = true }) {
  return (
    <group>
      <Floor />
      <WoodInlay position={[-9.2, 0.008, 1.4]} args={[3.2, 0.02, 7.4]} color="#806247" />
      <WoodInlay position={[9.2, 0.008, 1.4]} args={[3.2, 0.02, 7.4]} color="#806247" />

      <Rounded args={[28.4, 6.8, 0.35]} position={[0, 3.4, -10.8]} color={PALETTE.wall} radius={0.04} />
      <Rounded args={[10.8, 4.9, 0.12]} position={[0, 2.75, -10.56]} color="#80664e" radius={0.025} />
      {Array.from({ length: 28 }, (_, index) => (
        <mesh key={index} position={[-5.25 + index * 0.39, 2.75, -10.47]}>
          <boxGeometry args={[0.035, 4.8, 0.035]} />
          <meshStandardMaterial color="#5f4b39" roughness={0.72} />
        </mesh>
      ))}

      <GlassWall side={-1} />
      <GlassWall side={1} />

      <Rounded args={[28, 0.18, 0.42]} position={[0, 0.14, -10.5]} color="#596765" radius={0.02} />
      <Rounded args={[0.42, 0.18, 22]} position={[-13.68, 0.14, 0]} color="#596765" radius={0.02} />
      <Rounded args={[0.42, 0.18, 22]} position={[13.68, 0.14, 0]} color="#596765" radius={0.02} />
      <Rounded args={[28, 0.18, 0.42]} position={[0, 0.14, 10.75]} color="#596765" radius={0.02} />

      <Column x={-11.4} z={-5.4} />
      <Column x={11.4} z={-5.4} />
      <Column x={-11.4} z={3.6} />
      <Column x={11.4} z={3.6} />

      <DepartmentDoor position={[-8.6, 0, -10.52]} label="门诊科室" sublabel="OUTPATIENT CLINICS" />
      <DepartmentDoor position={[8.6, 0, -10.52]} label="医生办公室" sublabel="PHYSICIAN OFFICE" accent="#a7835d" />
      <DepartmentDoor position={[-13.68, 0, -4.7]} rotation={[0, Math.PI / 2, 0]} label="科研中心" sublabel="RESEARCH CENTER" />
      <DepartmentDoor position={[13.68, 0, -4.7]} rotation={[0, -Math.PI / 2, 0]} label="住院部" sublabel="INPATIENT · 即将开放" accent="#7d8d8e" />

      <WallSign text="门诊接待" subtext="RECEPTION & REGISTRATION" position={[0, 4.75, -10.38]} width={5.2} />

      <ReceptionDesk />
      <CharacterShowcase type="nurse" position={[1.45, 0, -4.55]} rotation={[0, 0.2, 0]} scale={1.02} />
      {showStaticDoctor && <CharacterShowcase type="doctor" position={[0.15, 0, 6.5]} rotation={[0, Math.PI, 0]} scale={1.04} />}

      <WaitingZone side={-1} />
      <WaitingZone side={1} />
      <CharacterShowcase type="patient" position={[-6.0, 0, 4.7]} rotation={[0, -0.75, 0]} scale={1.02} />
      <CharacterShowcase type="patientWoman" position={[7.15, 0, 4.9]} rotation={[0, 0.7, 0]} scale={1.02} />

      <Plant position={[-12.2, 0, 8.1]} scale={1.28} />
      <Plant position={[12.2, 0, 8.1]} scale={1.28} />
      <Plant position={[-11.8, 0, -8.9]} scale={1.12} />
      <Plant position={[11.8, 0, -8.9]} scale={1.12} />
      <Plant position={[-5.0, 0, -8.2]} scale={0.95} />

      <InfoKiosk />
      <MedicalCart />

      <group position={[0, 5.05, 1.4]}>
        {[-1.55, 1.55].map((x) => (
          <mesh key={x} position={[x, 0.42, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.84, 6]} />
            <meshStandardMaterial color="#586d71" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
        <WallSign text="门诊大厅" subtext="1F · OUTPATIENT LOBBY" position={[0, 0, 0]} width={4.2} />
      </group>

      <Ceiling />

      <WallSign text="门诊大厅 · 1F" subtext="请前往接待台登记" position={[0, 3.25, 10.8]} rotation={[0, Math.PI, 0]} width={4.2} dark={false} />
      <Rounded args={[9.2, 0.2, 0.2]} position={[0, 4.25, 10.75]} color="#53666a" radius={0.025} />
      {[-4.4, 4.4].map((x) => (
        <Rounded key={x} args={[0.2, 4.25, 0.2]} position={[x, 2.12, 10.75]} color="#53666a" radius={0.025} />
      ))}
      <mesh position={[0, 2.0, 10.72]}>
        <planeGeometry args={[8.6, 3.9]} />
        <meshPhysicalMaterial color="#8fb0b5" transparent opacity={0.16} roughness={0.05} metalness={0.1} side={DoubleSide} depthWrite={false} />
      </mesh>

      <fog attach="fog" args={[new Color('#71858a'), 26, 58]} />
    </group>
  )
}
