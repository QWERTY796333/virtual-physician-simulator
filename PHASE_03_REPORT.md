# Phase 03 开发报告

## P03-0：观察 / 探索双模式框架

状态：已完成并验证。

### 本次完成

- 在 `/art-prototype` 增加“观察模式 / 探索模式”切换。
- 完整保留原有四个观察机位和观察模式页面信息。
- 探索模式暂时使用现有人眼视角机位，隐藏观察模式标题、说明卡片和机位栏。
- 探索模式隐藏原静态医生 NPC，为 P03-1 可控玩家角色让位。
- 增加最小探索 HUD，显示当前区域、鼠标操作和 ESC 返回提示。
- 支持 `Esc` 从探索模式返回观察模式。
- 未修改大厅几何、材质、灯光、家具或原有五个功能页面。

### 涉及文件

- `src/pages/ArtPrototype.jsx`
- `src/features/hospital/prototype/PrototypeScene.jsx`
- `src/features/hospital/prototype/HallPrototype.jsx`
- `src/styles/hospital-prototype.css`
- `screenshots/phase-03/p03-0-observe.png`
- `screenshots/phase-03/p03-0-explore.png`

### 运行验证

- `npm run build`：通过，退出码 0。
- 1192 个模块成功转换。
- 观察模式：四个机位按钮正常，原有信息正常显示。
- 探索模式：观察覆盖层隐藏，探索 HUD 正常显示。
- `Esc`：可返回观察模式。
- 原有页面 `/`、`/clinical`、`/research`、`/profile`、`/model`：均正常加载。
- 浏览器控制台：无错误。

### 实际运行截图

#### 观察模式

![P03-0 观察模式](screenshots/phase-03/p03-0-observe.png)

#### 探索模式框架

![P03-0 探索模式框架](screenshots/phase-03/p03-0-explore.png)

### 当前限制

- P03-0 只建立模式框架，尚未加入玩家移动、第三人称跟随、动画或碰撞。
- 探索模式目前使用人眼观察机位，静态医生暂时隐藏，因此画面中暂无可控玩家。
- 3D 路由包仍超过 500 kB，属于已有 Vite 警告，不影响运行。

### 下一步

P03-1：使用现有静态医生模型接入临时可控角色，完成 WASD / 方向键移动、加速减速和朝向平滑，不制作假骨骼动画。
