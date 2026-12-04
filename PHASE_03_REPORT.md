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

## P03-1：临时可控医生与移动验证

状态：已完成并验证。

### 本次完成

- 在探索模式接入现有 `doctor-light.glb`，保持 1.86 m 人物比例和原出生点 `[0.15, 0, 6.5]`。
- 复用人物归一化逻辑，避免为临时玩家重复模型处理代码。
- 支持 `WASD` 和方向键移动，移动方向基于当前相机朝向。
- 使用基于帧间隔的速度插值实现加速、减速和人物朝向平滑。
- 键盘输入直接在 R3F 帧循环中处理，不触发逐帧 React 状态更新。
- 窗口失焦时清空按键和速度，避免返回页面后角色继续移动。
- 探索 HUD 增加移动键提示；观察模式、四个观察机位和原有五个功能页面保持不变。
- 未添加虚构骨骼动画，未修改大厅几何、材质、灯光或家具。

### 涉及文件

- `src/features/hospital/prototype/PlayerCharacter.jsx`
- `src/features/hospital/prototype/CharacterShowcase.jsx`
- `src/features/hospital/prototype/PrototypeScene.jsx`
- `src/pages/ArtPrototype.jsx`
- `screenshots/phase-03/p03-1-spawn.png`
- `screenshots/phase-03/p03-1-moved.png`

### 运行验证

- `npm run build`：通过，退出码 0，1193 个模块成功转换。
- 实际按住 `W`：玩家从大厅前部移动到接待台区域。
- 实际按住方向键：玩家可向右移动。
- 拖动旋转相机后再次按 `W`：玩家移动方向随相机朝向改变。
- `Esc`：可返回观察模式，四个观察机位按钮恢复。
- 原有页面 `/`、`/clinical`、`/research`、`/profile`、`/model`：均正常加载。
- 浏览器控制台：无错误。
- `npm run lint`：未能执行，`oxlint` 原生绑定被 Windows Application Control 策略阻止；不影响本次构建和运行验证。

### 实际运行截图

#### 探索模式出生点

![P03-1 玩家出生点](screenshots/phase-03/p03-1-spawn.png)

#### 按住 W 移动后

![P03-1 玩家移动后](screenshots/phase-03/p03-1-moved.png)

### 当前限制

- 当前医生仍是静态双臂展开模型，仅用于验证移动，不代表最终人物姿态。
- 尚未接入第三人称跟随镜头、Idle / Walk 动画和碰撞体。
- 移动截图可看到角色接近接待台；穿墙和穿家具问题将在 P03-4 统一处理。
- 3D 路由包仍超过 500 kB，属于已有 Vite 警告。

### 下一步

P03-2：实现第三人称跟随镜头，支持鼠标拖动旋转、滚轮缩放，并保持玩家位于画面中心。

## P03-2：第三人称跟随镜头

状态：已完成并验证。

### 本次完成

- 将观察相机与探索相机拆分为独立组件，保留原有四个观察机位和切换动画。
- 探索模式使用玩家后上方跟随视角，进入探索时平滑过渡到第三人称机位。
- 相机随玩家位移同步移动，玩家始终保持在画面中心附近。
- 鼠标拖动可环绕玩家旋转，滚轮可缩放，限制最近 / 最远距离和俯仰角度。
- 探索相机禁用右键平移，避免跟随目标被意外移走。
- 探索视野调整为 55°，返回观察模式后恢复各机位原有 FOV。
- 探索模式关闭一次性 `ContactShadows`，避免出生点残留静态接触阴影；动态阴影继续由场景方向光负责。
- 未引入新依赖，未修改大厅布局、材质、灯光参数或原有功能页面。

### 涉及文件

- `src/features/hospital/prototype/PrototypeScene.jsx`
- `screenshots/phase-03/p03-2-follow.png`
- `screenshots/phase-03/p03-2-follow-move.png`
- `screenshots/phase-03/p03-2-rotate.png`
- `screenshots/phase-03/p03-2-zoom.png`

### 运行验证

- `npm run build`：通过，退出码 0，1193 个模块成功转换。
- 进入探索模式：相机平滑切换到玩家后上方，人物位于画面中心。
- 按住 `W`：玩家前进时相机同步跟随，背景变化而人物保持稳定构图。
- 鼠标拖动：相机可环绕玩家旋转。
- 滚轮：可调整跟随距离。
- `Esc`：可返回观察模式，四个观察机位恢复正常。
- 原有页面 `/`、`/clinical`、`/research`、`/profile`、`/model`：均正常加载。
- 浏览器控制台：无错误。
- `npm run lint`：仍被 Windows Application Control 对 `oxlint` 原生绑定的策略阻止，与 P03-1 相同。

### 实际运行截图

#### 第三人称跟随视角

![P03-2 第三人称跟随](screenshots/phase-03/p03-2-follow.png)

#### 玩家移动后相机跟随

![P03-2 相机跟随移动](screenshots/phase-03/p03-2-follow-move.png)

#### 鼠标拖动旋转

![P03-2 拖动旋转](screenshots/phase-03/p03-2-rotate.png)

#### 滚轮缩放

![P03-2 滚轮缩放](screenshots/phase-03/p03-2-zoom.png)

### 当前限制

- 相机尚未加入墙体碰撞，极端角度下可能靠近或穿入墙体。
- 人物仍为静态模型，动画将在 P03-3 处理。
- 3D 路由包仍超过 500 kB，属于已有 Vite 警告。

### 下一步

P03-3：寻找与医院风格协调的 CC0 蒙皮医生模型，先提供预览、来源和授权信息，经确认后接入 Idle / Walk 动画。


