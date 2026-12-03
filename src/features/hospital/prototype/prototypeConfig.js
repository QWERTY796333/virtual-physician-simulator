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
