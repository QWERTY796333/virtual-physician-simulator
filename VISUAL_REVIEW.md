# 虚拟医生模拟器 · 视觉审查材料

## 审查版本

- 仓库：`QWERTY796333/virtual-physician-simulator`
- 分支：`main`
- 截图对应代码提交：`26af318b889401ca960eeb5915e9b2fb08def98c`
- 提交说明：`Phase 02: publish visual prototype and project documentation`
- 页面路径：`/art-prototype`
- 截图时间：2026-12-04

本次截图来自当前代码实际运行的 Vite 开发服务器与 Chromium WebGL 画面。截图尺寸均为 `1920 × 1080`。为避免页面 HTML 覆盖层遮挡建筑，截图前仅在浏览器中隐藏了页头、标题、说明卡片、机位栏等界面元素；没有修改场景几何、材质、灯光、人物位置或相机预设，也没有使用 AI 生成图、渲染示意图或后期美化。

## 截图清单

### 1. 大厅整体全景

![大厅整体全景](visual-review/preview-overall.png)

展示门诊大厅完整空间布局、双侧玻璃立面、弧形天花、接待中心、候诊区和人物关系。

### 2. 人眼高度视角

![人眼高度视角](visual-review/preview-eye-level.png)

使用现有“人眼视角”机位，接近正常人物视线高度，用于检查空间尺度、导视和人物比例。

### 3. 接待台及周边区域

![接待台及周边区域](visual-review/preview-reception.png)

使用现有“接待中心”机位，展示弧形接待台、护士、候诊区和科室入口。

### 4. 天花板、灯光与建筑结构

![天花板、灯光与建筑结构](visual-review/preview-ceiling.png)

通过真实 OrbitControls 鼠标操作调整观察角度，展示弧形天花、结构横梁、灯带、木饰面和立柱关系。

### 5. 人物模型组图

![人物模型组图](visual-review/preview-characters.png)

通过真实 OrbitControls 缩放调整取景，展示医生、护士、男性患者和女性患者的当前静态姿态与场景比例。

## 当前模型与材质

### 人物模型

| 本地文件 | 模型 | 来源 | 许可证 | 当前状态 |
|---|---|---|---|---|
| `public/models/characters/doctor-light.glb` | Doctor Light | Grab3D | CC0 1.0 | 医生；静态站立展示姿态 |
| `public/models/characters/nurse-light.glb` | Nurse Light | Grab3D | CC0 1.0 | 接待台护士；静态站立展示姿态 |
| `public/models/characters/man-light.glb` | Casual Man Light | Grab3D | CC0 1.0 | 男性患者；静态站立展示姿态 |
| `public/models/characters/woman-light.glb` | Casual Woman Light | Grab3D | CC0 1.0 | 女性患者；静态站立展示姿态 |

四个 GLB 均已下载到本地，运行时不依赖外部模型链接。详细来源见 `ASSET_CREDITS.md`。

二进制检查结果：四个模型均为单节点、单网格，未包含蒙皮骨骼或动画片段。因此当前人物只能整体平移、旋转和缩放，尚不能播放自然的 Idle / Walk 动画。

### 地面与木饰面

| 本地目录 | 素材 | 来源 | 许可证 | 用途 |
|---|---|---|---|---|
| `public/textures/stone-floor/` | Concrete 034，1K JPG | ambientCG | CC0 1.0 | 大厅地面 Color、NormalGL、Roughness |
| `public/textures/wood-floor/` | Wood Floor 001，1K JPG | ambientCG | CC0 1.0 | 候诊区与天花木饰面 Color |

### 程序化材质

场景中的墙面、金属、玻璃、座椅、绿植、灯具、标识和家具均使用 Three.js 程序化几何与 PBR 材质，包括：

- `meshStandardMaterial`：墙面、木材、座椅、植物和一般家具；
- `meshPhysicalMaterial`：玻璃与透明材质；
- `MeshReflectorMaterial`：大厅地面反射；
- `CanvasTexture`：门诊标识、导视牌和目录屏幕；
- `RoundedBox`：座椅、接待台、门框和家具倒角。

## 建筑、灯光与家具实现

### 建筑与空间

主要实现位于 `src/features/hospital/prototype/HallPrototype.jsx`。

- 大厅平面约 `28 × 23` 米。
- 弧形天花通过 `PlaneGeometry` 顶点位移生成。
- 天花结构肋使用 `QuadraticBezierCurve3 + TubeGeometry`。
- 两侧玻璃立面由透明玻璃平面、金属框和室外建筑剪影组成。
- 科室门、立柱、墙面木饰面和导视牌均为程序化几何。
- 标识文字通过运行时 `CanvasTexture` 生成，不依赖外部图片。

### 灯光与渲染

主要实现位于 `src/features/hospital/prototype/PrototypeScene.jsx`。

- 环境光、半球光、暖色主方向光和冷色补光。
- 三个顶部聚光灯营造接待区和候诊区层次。
- Drei `Environment + Lightformer` 提供简洁环境反射。
- 主方向光使用 `2048 × 2048` 阴影贴图。
- `ContactShadows` 提供静态接触阴影。
- 地面使用 `MeshReflectorMaterial` 增加石材反射。
- Canvas 使用 `DPR 1–1.5`、抗锯齿和 ACES 色调映射曝光配置。

### 家具与陈设

- 弧形接待台由 13 段圆角几何组成。
- 候诊区包含两组座椅、木饰面地台和边几。
- 绿植由花盆、枝干和 24 片程序化叶片组成。
- 导诊台使用程序化目录屏幕。
- 医疗推车由多层台面、金属支架和轮子组成。
- 天花木条、灯带和结构横梁均为独立程序化网格。

## 人物当前姿态情况

当前四名人物均为静态展示模型：

- 医生位于大厅中轴附近，穿白大褂，双臂自然张开。
- 护士位于接待台后方，穿粉色制服。
- 男性患者位于左侧候诊区附近。
- 女性患者位于右侧候诊区附近。

人物已按身高统一缩放，医生约 `1.86 m`、护士约 `1.74 m`、男性患者约 `1.82 m`、女性患者约 `1.74 m`。当前没有骨骼动画、待机呼吸或行走循环，因此近看会带有静态模特/展示人台感。

## 已知视觉问题

1. **人物静态感明显**：当前 GLB 无骨骼和动画，无法表现自然站立、呼吸或行走。
2. **风格化而非照片级**：场景目标是现代、明亮、轻写实的风格化实时渲染，不是照片级写实。
3. **部分道具较简化**：植物叶片、室外建筑剪影、玻璃和部分家具细节仍偏程序化低多边形。
4. **天花细节重复度较高**：木条和结构肋重复排列，近距离观看时节奏较单一。
5. **标识为运行时 Canvas 纹理**：清晰度依赖画布分辨率和浏览器字体，极端近距离可能略软。
6. **性能与包体压力**：3D 路由包当前约 `1.1 MB`，四个静态人物 GLB 合计约 `34.5 MB`，地面反射和阴影也会增加 GPU 开销。
7. **尚无可玩探索内容**：当前版本仍是视觉原型，没有角色移动、碰撞、交互点或游戏 HUD。

## 本次材料范围

本次只新增 `visual-review/` 截图和 `VISUAL_REVIEW.md`，没有修改现有功能、场景设计、相机预设、素材或源码。
