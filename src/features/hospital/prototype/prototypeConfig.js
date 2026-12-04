export const CAMERA_PRESETS = [
  {
    id: 'overview',
    label: '大厅全景',
    caption: '空间布局与整体材质',
    position: [18, 13, 21],
    target: [0, 1.2, -1.5],
    fov: 42,
  },
  {
    id: 'human',
    label: '人眼视角',
    caption: '真实身高与未来探索体验',
    position: [0.55, 1.75, 9.2],
    target: [0, 1.45, -2.8],
    fov: 60,
  },
  {
    id: 'reception',
    label: '接待中心',
    caption: '接待台、导视与人物比例',
    position: [8.5, 4.8, 11.5],
    target: [0, 1.4, -2.2],
    fov: 46,
  },
  {
    id: 'lounge',
    label: '候诊区域',
    caption: '家具、绿植与自然光',
    position: [-11.5, 5.2, 10.5],
    target: [-4.5, 1.1, -1.2],
    fov: 46,
  },
]

export const CHARACTER_ASSETS = {
  doctor: '/models/characters/doctor-light.glb',
  doctorRigged: '/models/characters/doctor-rigged.glb',
  nurse: '/models/characters/nurse-light.glb',
  patient: '/models/characters/man-light.glb',
  patientWoman: '/models/characters/woman-light.glb',
}

export const TEXTURE_ASSETS = {
  stone: {
    color: '/textures/stone-floor/Concrete034_1K-JPG_Color.jpg',
    normal: '/textures/stone-floor/Concrete034_1K-JPG_NormalGL.jpg',
    roughness: '/textures/stone-floor/Concrete034_1K-JPG_Roughness.jpg',
  },
  wood: {
    color: '/textures/wood-floor/WoodFloor001_1K-JPG_Color.jpg',
    normal: '/textures/wood-floor/WoodFloor001_1K-JPG_NormalGL.jpg',
    roughness: '/textures/wood-floor/WoodFloor001_1K-JPG_Roughness.jpg',
  },
}

export const PLAYER_RADIUS = 0.32

export const INTERACTION_POINTS = [
  {
    id: 'reception',
    label: '门诊接待',
    action: '进入诊疗工作台',
    route: '/clinical',
    position: [0, 0, -0.4],
    radius: 1.8,
  },
  {
    id: 'research',
    label: '科研中心',
    action: '进入科研数据中心',
    route: '/research',
    position: [-12.9, 0, -4.7],
    radius: 1.5,
  },
  {
    id: 'office',
    label: '医生办公室',
    action: '查看医生档案',
    route: '/profile',
    position: [8.6, 0, -9.6],
    radius: 1.5,
  },
]

const receptionSegments = Array.from({ length: 13 }, (_, index) => {
  const angle = -0.58 + (index / 12) * 1.16
  return {
    kind: 'circle',
    x: Math.sin(angle) * 4.15,
    z: -2.85 + Math.cos(angle) * 1.5,
    radius: 0.62,
    height: 1.2,
  }
})

const waitingChairs = [-1, 1].flatMap((side) =>
  [0, 1.7, 3.4].flatMap((z) =>
    [-0.76, 0.76].map((offset) => ({
      kind: 'circle',
      x: side * 7.2 + offset,
      z,
      radius: 0.46,
      height: 1.25,
    })),
  ),
)

export const HALL_COLLIDERS = [
  { kind: 'box', minX: -14.2, maxX: 14.2, minZ: -10.98, maxZ: -10.62, height: 4.6 },
  { kind: 'box', minX: -14.02, maxX: -13.68, minZ: -10.75, maxZ: 10.75, height: 4.6 },
  { kind: 'box', minX: 13.68, maxX: 14.02, minZ: -10.75, maxZ: 10.75, height: 4.6 },
  { kind: 'box', minX: -13.85, maxX: 13.85, minZ: 10.55, maxZ: 10.95, height: 4.6 },
  ...[-11.4, 11.4].flatMap((x) =>
    [-5.4, 3.6].map((z) => ({ kind: 'circle', x, z, radius: 0.34, height: 4.4 })),
  ),
  ...receptionSegments,
  { kind: 'box', minX: -2.4, maxX: 2.4, minZ: -4.58, maxZ: -3.72, height: 1.2 },
  ...waitingChairs,
  ...[-1, 1].map((side) => ({ kind: 'circle', x: side * 8.55, z: 1.7, radius: 0.4, height: 0.85 })),
  { kind: 'circle', x: -12.2, z: 8.1, radius: 0.85, height: 2.2 },
  { kind: 'circle', x: 12.2, z: 8.1, radius: 0.85, height: 2.2 },
  { kind: 'circle', x: -11.8, z: -8.9, radius: 0.42, height: 1.5 },
  { kind: 'circle', x: 11.8, z: -8.9, radius: 0.42, height: 1.5 },
  { kind: 'circle', x: -5, z: -8.2, radius: 0.36, height: 0.95 },
  { kind: 'circle', x: 10.6, z: 6.5, radius: 0.62, height: 1.5 },
  { kind: 'circle', x: -10.7, z: -5.5, radius: 0.62, height: 1.5 },
]

export const CAMERA_NPC_BLOCKERS = [
  { kind: 'circle', x: 1.45, z: -4.55, radius: 0.34, height: 1.8 },
  { kind: 'circle', x: -6.0, z: 4.7, radius: 0.34, height: 1.9 },
  { kind: 'circle', x: 7.15, z: 4.9, radius: 0.34, height: 1.8 },
]
