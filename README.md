# 虚拟医生模拟器（Virtual Physician Simulator）

以现代综合医院为背景的医学教育交互模拟项目。当前阶段为 **Phase 02：视觉原型精修**，包含可实时旋转查看的 3D 门诊大厅，以及原有五个 React 功能页面。

项目最终目标是让玩家扮演年轻医生，在现代化医院中探索不同区域，并通过场景内交互进入临床模拟、科研实验室、个人档案等功能。当前交付仍处于视觉原型验证阶段，不是完整游戏。

> 所有病例与医学内容均为教学模拟，不用于真实诊疗。

![虚拟医生模拟器 3D 门诊大厅](screenshots/prototype-desktop.png)

## 技术栈

- React 19
- JavaScript（ES Modules）
- Vite 8
- React Router 7
- Three.js
- React Three Fiber
- React Three Drei
- Recharts
- localStorage

## 环境要求

- Node.js 20.19+ 或 22.12+
- npm 10+
- 支持 WebGL 2 的现代浏览器

## 安装与运行

```bash
npm install
npm run dev
```

默认开发地址：

```text
http://localhost:5173
```

## 构建与预览

```bash
npm run build
npm run preview
```

生产预览默认地址：

```text
http://localhost:4173
```

## 主要页面

| 路径 | 内容 |
|---|---|
| `/` | 原有项目首页 |
| `/clinical` | 临床模拟 |
| `/research` | 科研实验室 |
| `/profile` | 个人档案 |
| `/model` | 模型说明 |
| `/art-prototype` | 实时 3D 医院门诊大厅视觉原型 |

## 3D 视觉原型操作

- 鼠标左键拖动：旋转视角
- 滚轮：缩放
- 鼠标右键拖动：平移
- 底部机位按钮：切换大厅全景、人眼视角、接待中心、候诊区域
- 手机端：单指旋转，双指缩放/平移

本阶段不包含角色移动、碰撞、诊疗交互或完整游戏 HUD。

## 项目结构

```text
src/
  components/          原有布局与通用组件
  pages/               原有页面与 ArtPrototype
  features/hospital/   3D 医院原型代码
  styles/              原有样式与 3D 原型样式
public/
  models/characters/   本地 CC0 人物 GLB
  textures/            本地 CC0 PBR 材质
screenshots/           阶段截图与前后对比
videos/                阶段交互短视频
```

## 素材授权

外部人物与材质均保存在 `public/`，运行时不依赖外部素材链接。详细来源、作者和许可证见 [ASSET_CREDITS.md](./ASSET_CREDITS.md)。

## 当前开发进度

### 已完成

- Phase 01：React + Vite 项目骨架、路由和五个功能页面。
- Phase 02：实时 3D 门诊大厅视觉原型。
- 医院建筑、弧形天花、玻璃立面、石材地面、木饰面和灯光。
- 医生、护士、患者 NPC 和四个推荐观察机位。
- 本地 CC0 人物模型与 PBR 材质。
- 桌面和手机尺寸适配。
- 阶段性交付包与构建验证。

### 尚未完成

- 第三人称角色移动和 Walk/Idle 动画。
- 场景边界、墙体与家具碰撞。
- 接待台、科研入口、医生办公室等场景交互。
- 游戏 HUD、任务提示、设置和小地图。
- 移动端虚拟摇杆与交互按钮。
- 临床、科研、档案页面与 3D 大厅的双向位置恢复。

## 已知问题

- 3D 原型为懒加载分包，Vite 会提示分包超过 500 kB，不影响运行。
- Three.js 依赖内部可能出现 `THREE.Clock` 弃用警告。
- 人物为静态 CC0 模型，尚未新增动画。
- 当前场景为高质量风格化实时渲染，不是照片级写实。
- 项目代码尚未指定开源许可证；外部素材许可证见 `ASSET_CREDITS.md`。
