# 素材来源与授权记录

更新日期：2026-12-04

本项目视觉原型使用实时 Three.js / React Three Fiber 渲染。外部素材均已下载到 `public/` 本地目录，运行时不依赖素材站点的图片或模型外链。

## 人物模型

| 本地文件 | 模型名称 | 作者 / 来源 | 原始页面 | 下载地址 | 许可证 | 使用方式 |
|---|---|---|---|---|---|---|
| `public/models/characters/doctor-light.glb` | Doctor Light | Grab3D | https://grab3d.com/models/characters/doctor/ | https://grab3d.com/dl/doctor/doctor-light.glb | CC0 1.0 Universal | 观察模式医生 NPC；统一缩放到约 1.86 m |
| `public/models/characters/doctor-rigged.glb` | Doctor Rigged | Grab3D | https://grab3d.com/models/characters/doctor/ | https://grab3d.com/dl/doctor-rigged/doctor-rigged.glb | CC0 1.0 Universal | 探索模式玩家；24 关节蒙皮，原生 Walk / Run，程序生成骨骼 Idle；原始 GLB 保持不变 |
| `public/models/characters/nurse-light.glb` | Nurse Light | Grab3D | https://grab3d.com/models/characters/nurse/ | https://grab3d.com/dl/nurse/nurse-light.glb | CC0 1.0 Universal | 接待台护士；统一缩放到约 1.74 m |
| `public/models/characters/man-light.glb` | Casual Man Light | Grab3D | https://grab3d.com/models/characters/man/ | https://grab3d.com/dl/man/man-light.glb | CC0 1.0 Universal | 男性患者 NPC；统一缩放到约 1.82 m |
| `public/models/characters/woman-light.glb` | Casual Woman Light | Grab3D | https://grab3d.com/models/characters/woman/ | https://grab3d.com/dl/woman/woman-light.glb | CC0 1.0 Universal | 女性患者 NPC；统一缩放到约 1.74 m |

授权说明：Grab3D 将其模型以 CC0 1.0 Universal 公共领域贡献方式发布，允许个人及商业使用、修改和再分发，不要求署名。

- Grab3D 许可证：https://grab3d.com/license/
- CC0 法律文本：https://creativecommons.org/publicdomain/zero/1.0/legalcode

注意：Doctor Rigged 已于 2026-12-04 重新下载并验证，包含 24 关节蒙皮以及 Walk / Run 动画。来源方披露该模型为 AI 辅助制作：基础网格与贴图由 Meshy 生成，后在 Blender 中清理、缩放、贴图和检查。原始授权文件保存在 `public/models/characters/doctor-rigged.LICENSE.txt`。

## PBR 材质

| 本地目录 | 素材名称 | 作者 / 来源 | 原始页面 | 下载地址 | 许可证 | 使用方式 |
|---|---|---|---|---|---|---|
| `public/textures/stone-floor/` | Concrete 034，1K JPG | ambientCG | https://ambientcg.com/view?id=Concrete034 | https://ambientcg.com/get?file=Concrete034_1K-JPG.zip | CC0 1.0 Universal | 大厅地面；使用 Color、NormalGL、Roughness 贴图 |
| `public/textures/wood-floor/` | Wood Floor 001，1K JPG | ambientCG | https://ambientcg.com/view?id=WoodFloor001 | https://ambientcg.com/get?file=WoodFloor001_1K-JPG.zip | CC0 1.0 Universal | 候诊区与天花木饰面；使用 Color 贴图 |

授权说明：ambientCG 全部素材采用 CC0 1.0 Universal，允许复制、修改、分发及商业使用。

- ambientCG 许可证：https://ambientcg.com/license/

## 项目自制内容

以下内容由本项目代码程序化生成，不包含第三方模型或贴图：

- 门诊大厅建筑、弧形天花、墙体、立柱、玻璃门框和室外建筑剪影。
- 弧形接待台、候诊座椅、导诊台、医疗推车。
- 绿植、灯具、线性照明和场景指示牌。
- 深蓝与低饱和青绿色导视系统。
- 场景灯光、环境反射、地面反射和接触阴影。
- 原型页面 HUD、推荐机位与加载界面。

这些程序化组件保留了后续替换为 GLB/GLTF 医院套件、家具套件和植物模型的接口。

## 仅作视觉参考、未导入项目的资源

- HOK，NewYork-Presbyterian David H. Koch Center：https://www.hok.com/projects/view/newyork-presbyterian-david-h-koch-center-2/
- 用户提供的医院大厅参考图：仅用于空间、材质、灯光和镜头方向比较，未复制或分发到项目中。
