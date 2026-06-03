---
name: galaxy-particle-visualization
overview: 从零创建一个银河系粒子可视化交互网页，包含粒子展开动画、螺旋星系渲染、鼠标拖拽/滚轮交互、恒星系点击探索、行星信息展示及科普内容等完整功能。
design:
  architecture:
    framework: react
    component: shadcn
  styleKeywords:
    - 深空宇宙科技风
    - Glassmorphism
    - 粒子发光特效
    - 沉浸式全屏体验
    - 暗色主题
    - 毛玻璃面板
    - 呼吸灯动画
    - 科幻数据可视化
  fontSystem:
    fontFamily: Orbitron, Rajdhani, Noto Sans SC
    heading:
      size: 28px
      weight: 700
    subheading:
      size: 18px
      weight: 600
    body:
      size: 14px
      weight: 400
  colorSystem:
    primary:
      - "#00D4FF"
      - "#0099CC"
      - "#006688"
    background:
      - "#000010"
      - "#0A0A1A"
      - "#0D1117"
    text:
      - "#E8F4FC"
      - "#94A3B8"
      - "#64748B"
    functional:
      - "#FFB800"
      - "#FF006E"
      - "#00FF88"
todos:
  - id: init-project
    content: 使用 [skill:modern-web-app] 初始化 React+TS+Vite+Tailwind+shadcn 项目骨架
    status: completed
  - id: design-system
    content: 使用 [skill:ui-ux-pro-max] 生成宇宙科技风设计系统并配置全局样式
    status: completed
    dependencies:
      - init-project
  - id: download-icons
    content: 使用 [skill:lucide-icons] 下载所需图标（ArrowLeft ZoomIn Navigation Info 等）到 src/icons
    status: completed
    dependencies:
      - init-project
  - id: galaxy-core
    content: 实现银河系粒子系统核心引擎：螺旋数学模型生成器 + 自定义着色器 + 50000粒子BufferGeometry
    status: completed
    dependencies:
      - init-project
      - design-system
  - id: entry-animation
    content: 实现入场粒子爆发动画：shader uniform插值展开 + Loading过渡 + 音效节奏同步
    status: completed
    dependencies:
      - galaxy-core
  - id: interaction-control
    content: 实现交互控制：OrbitControls拖拽旋转 + 滚轮缩放 + 自转动画循环
    status: completed
    dependencies:
      - galaxy-core
  - id: star-labels
    content: 实现悬臂恒星标签系统：角度可见性判定 + 3D→2D屏幕投影 + 呼吸灯悬停效果
    status: completed
    dependencies:
      - interaction-control
  - id: star-system-view
    content: 实现恒星系二级视图：GSAP相机飞入 + 行星轨道粒子系统 + 数据卡片 + 科普面板
    status: completed
    dependencies:
      - star-labels
  - id: info-panel-ui
    content: 完善UI层：InfoPanel科普面板 + HUD导航栏 + ControlHints操作提示 + 响应式适配
    status: completed
    dependencies:
      - star-system-view
---

## 产品概述

一个基于 WebGL/Three.js 的银河系粒子可视化交互网页，以震撼的粒子展开动画开场，提供沉浸式的银河系探索体验。

## 核心功能

- **入场粒子爆发动画**：页面加载后，从单颗粒子迅速展开为包含数万粒子的螺旋星系，模拟银河系的螺旋臂结构（明亮核心 + 多条向外延展的旋臂 + 蓝色年轻恒星聚集区）
- **星系自转与交互控制**：星系持续缓慢自转；鼠标拖拽控制视角旋转（OrbitControls），滚轮控制缩放级别
- **悬臂恒星标签系统**：当视角旋转到对应螺旋臂区域时，动态显示该区域著名恒星系的名称标签（如太阳系、比邻星、天狼星、北极星、参宿四等）
- **恒星系二级探索视图**：点击恒星名称后，相机平滑飞入过渡，画面放大展示该恒星系的粒子俯瞰图（中心恒星 + 行星轨道环 + 行星粒子），右侧信息面板显示：各行星轨道速度、距恒星距离（AU/光年）、行星大小、公转周期等数据
- **科普信息面板**：右侧固定面板展示当前选中天体的科普知识（发现历史、物理特性、观测方法等）+ 从地球拍摄的真实天文影像（使用公开天文图片 API 或内置资源）

## 技术栈选型

| 层级 | 技术 | 说明 |
| --- | --- | --- |
| 3D渲染引擎 | Three.js (r158+) | WebGL 粒子系统、着色器、相机动画 |
| 前端框架 | React 18 + TypeScript | UI 组件化、状态管理 |
| 构建工具 | Vite 5 | 快速开发服务器、HMR |
| 样式方案 | Tailwind CSS 3 | 响应式布局、工具类样式 |
| UI组件库 | shadcn/ui | 信息面板、标签、卡片组件 |
| 动画库 | GSAP 3 | 相机飞行过渡、粒子展开动画 |
| 图标库 | Lucide Icons | UI 图标（不用 emoji） |


## 架构设计

### 系统架构分层

```
┌─────────────────────────────────────────────────┐
│                  UI Layer (React)                │
│  ┌──────────────┐ ┌────────────┐ ┌───────────┐ │
│  │ GalaxyCanvas │ │ InfoPanel  │ │ UILayer   │ │
│  │ (Three.js)   │ │ (shadcn)   │ │ (Labels)  │ │
│  └──────────────┘ └────────────┘ └───────────┘ │
├─────────────────────────────────────────────────┤
│              Engine Layer (TypeScript)           │
│  ┌──────────┐ ┌──────────┐ ┌─────────────────┐  │
│  │GalaxyGen  │ │StarSystem│ │CameraController│  │
│  │(粒子生成) │ │(恒星数据) │ │ (GSAP动画)     │  │
│  └──────────┘ └──────────┘ └─────────────────┘  │
├─────────────────────────────────────────────────┤
│             Data Layer (JSON/Const)              │
│  银河系结构数据 / 恒星系数据 / 行星数据 / 科普文案  │
└─────────────────────────────────────────────────┘
```

### 核心技术方案

1. **粒子系统**：使用 `THREE.Points` + `THREE.BufferGeometry` + 自定义 `ShaderMaterial` 实现 GPU 加速的数万粒子渲染。粒子颜色根据位置动态计算（核心偏黄白 → 旋臂蓝色区 → 外围暗淡）。入场动画通过 Shader uniform 控制粒子从原点向目标位置插值展开（缓动函数模拟爆炸扩散效果）
2. **螺旋星系数学模型**：

- 采用对数螺旋线方程 `r = a * e^(b*θ)` 生成 4 条主旋臂
- 每条旋臂内粒子位置加入高斯噪声模拟真实星系厚度和弥散
- 核心区域额外添加球对称分布的高密度亮粒子
- 总粒子量约 50,000~80,000（平衡视觉效果与性能）

3. **交互控制系统**：基于 `OrbitControls` 实现拖拽旋转和滚轮缩放，限制缩放范围和旋转角度。通过射线检测（Raycaster）判断鼠标是否悬停在可交互恒星标签区域
4. **视图状态机**：`GalaxyView`(银河全景) ↔ `TransitionView`(飞入过渡) ↔ `StarSystemView`(恒星系详情) 三种状态，使用 GSAP 控制相机平滑插值
5. **恒星系粒子俯瞰图**：进入二级视图时，重新渲染一个小型粒子系统（中心恒星 + N 个轨道环 + 轨道上的行星粒子点 + 轨道运动动画）

### 性能优化策略

- 使用 `InstancedMesh` 或 `Points` 批量渲染，减少 draw call
- 粒子纹理使用 Canvas 2D 生成圆形发光贴图（无需外部加载）
- 视锥体剔除：远距离时不渲染微小细节
- LOD 系统：远距离时降低粒子分辨率
- `requestAnimationFrame` 统一渲染循环，避免重复计算

### 数据流

```
用户交互事件 
  → React State 更新 
    → Three.js Scene/Camera 同步 
      → Shader Uniforms 更新 
        → GPU 渲染 
          → Canvas 输出
          → UI Overlay 同步更新（标签位置投射到屏幕坐标）
```

## 目录结构

```
c:/Users/杨茂果/CodeBuddy/20260602195717/
├── public/
│   └── textures/                    # 粒子纹理、星空背景、恒星影像
├── src/
│   ├── main.tsx                     # 应用入口
│   ├── App.tsx                      # 根组件（布局：画布 + UI层）
│   ├── components/
│   │   ├── galaxy/
│   │   │   ├── GalaxyCanvas.tsx     # [NEW] Three.js 画布容器，初始化渲染器/场景/相机
│   │   │   ├── GalaxyParticle.tsx   # [NEW] 银河系粒子系统核心组件（生成、着色器、动画）
│   │   │   ├── GalaxyCore.ts        # [NEW] 银河系核心亮区粒子（独立高密度粒子群）
│   │   │   ├── SpiralArm.ts         # [NEW] 单条螺旋臂的粒子生成逻辑（对数螺旋 + 噪声）
│   │   │   └── StarLabel.tsx        # [NEW] 恒星名称标签（3D→2D屏幕投影悬浮UI）
│   │   ├── starsystem/
│   │   │   ├── StarSystemView.tsx   # [NEW] 恒星系二级视图（行星轨道粒子系统）
│   │   │   ├── PlanetOrbit.ts       # [NEW] 行星轨道环渲染（椭圆轨道 + 运动动画）
│   │   │   └── PlanetInfo.tsx       # [NEW] 单个行星数据展示卡片
│   │   ├── ui/
│   │   │   ├── InfoPanel.tsx        # [NEW] 右侧科普信息面板（shadcn Card + ScrollArea）
│   │   │   ├── LoadingScreen.tsx    # [NEW] 入场 loading + 进度提示
│   │   │   └── ControlHints.tsx     # [NEW] 操作提示浮层（拖拽/缩放/点击说明）
│   │   └── common/
│   │       └── HUDOverlay.tsx       # [NEW] 顶部HUD（标题 + 当前视图指示器 + 缩放级别）
│   ├── engine/
│   │   ├── GalaxyGenerator.ts       # [NEW] 银河系几何数据生成器（螺旋数学模型）
│   │   ├── ParticleShader.ts        # [NEW] 自定义顶点/片元着色器（发光、大小衰减、颜色渐变）
│   │   ├── CameraController.ts      # [NEW] 相机控制（OrbitControls封装 + GSAP飞行动画）
│   │   ├── AnimationTimeline.ts     # [NEW] 时间轴管理（入场展开 → 自转 → 过渡动画序列）
│   │   └── InteractionManager.ts    # [NEW] 交互管理（射线检测、悬停判定、点击事件分发）
│   ├── data/
│   │   ├── galaxyData.ts            # [NEW] 银河系结构参数（臂数、倾角、粒子分布参数）
│   │   ├── starSystems.ts           # [NEW] 恒星系数据（名称、位置、类型、简介）
│   │   ├── planetData.ts            # [NEW] 各恒星系的行星详细数据
│   │   └── scienceArticles.ts       # [NEW] 科普文章内容库
│   ├── hooks/
│   │   ├── useGalaxyScene.ts        # [NEW] Three.js 场景生命周期 hook
│   │   ├── useViewState.ts          # [NEW] 视图状态管理 hook（枚举 + 切换逻辑）
│   │   └── useScreenProjection.ts   # [NEW] 3D坐标→2D屏幕坐标投影 hook（用于标签定位）
│   ├── shaders/
│   │   ├── galaxy.vert.glsl         # [NEW] 银河系顶点着色器（粒子大小随距离衰减）
│   │   └── galaxy.frag.glsl         # [NEW] 银河系片元着色器（圆形发光、颜色混合）
│   ├── utils/
│   │   ├── math.ts                  # [NEW] 数学工具（螺旋线、噪声、插值）
│   │   └── constants.ts             # [NEW] 全局常量（粒子数量、颜色、速度等）
│   ├── styles/
│   │   └── globals.css              # [NEW] 全局样式 + Tailwind 指令 + 自定义动画
│   └── types/
│       ├── galaxy.ts                # [NEW] 银河系相关类型定义
│       └── star.ts                  # [NEW] 恒星/行星相关类型定义
├── index.html                       # HTML 入口
├── package.json                     # 依赖声明
├── tsconfig.json                    # TS 配置
├── vite.config.ts                   # Vite 配置（GLSL 插件）
├── tailwind.config.ts               # Tailwind 配置
└── postcss.config.js                # PostCSS 配置
```

## 关键实现要点

1. **粒子展开动画**：初始时所有粒子位置 = (0,0,0)，通过 shader uniform `uProgress`(0→1) 在 2~3 秒内插值到各自的目标螺旋位置，配合指数缓出 easeOutExpo 营造"大爆炸"式展开效果
2. **标签可见性判定**：每个恒星标签关联一个 3D 空间位置 + 可视角度范围（θ_min, θ_max）；实时计算相机朝向与标签方向的夹角，当夹角 < 阈值且距离 < 最大距离时显示标签
3. **相机飞入过渡**：GSAP Timeline 序列化控制 camera.position + camera.lookAt + FOV 变化，时长约 1.5s，使用 Power2.easeInOut 缓动
4. **恒星影像**：使用 NASA APOD API 或内置占位图，优先展示真实天文摄影

## 设计风格：深空宇宙科技风 (Deep Space Cosmic Tech)

整体视觉以深邃宇宙为基调，营造沉浸式太空探索氛围。采用暗色系玻璃态(Glassmorphism)设计语言，半透明面板悬浮于星系之上，与粒子光效形成强烈对比。

## 页面规划（3个核心视图）

### 视图一：银河系全景视图（主界面）

- **顶部导航块**：深色毛玻璃标题栏，左侧显示"银河系探索器"标题 + 当前视图状态指示灯，右侧显示缩放级别百分比
- **中央画布块**：全屏 Three.js Canvas 占据主体区域，银河系粒子居中渲染，深空背景点缀远景星点
- **浮动操作提示块**：左下角半透明卡片，图标+文字说明操作方式（拖拽旋转 / 滚轮缩放 / 点击探索）
- **恒星标签层块**：CSS3D 或绝对定位 div 层叠在 Canvas 上，标签样式为细线连接 + 发光文字 + 悬停高亮效果
- **右侧信息抽屉块**（收缩状态）：窄条形触发按钮，展开后显示简要银河系概况

### 视图二：恒星系俯瞰视图（二级页面）

- **返回按钮块**：左上角箭头按钮 + "返回银河系"文字，点击触发相机退回动画
- **恒星系名称标题块**：中央上方大字号显示当前恒星系中英文名称
- **恒星系粒子场景块**：重新渲染的小型粒子系统——中心发光恒星 + 多层椭圆轨道环（半透明线条）+ 轨道上运动的行星小点
- **底部行星数据列表面板**：横向滚动的行星卡片列表，每张卡片含：行星名、轨道速度、距离(AU)、直径、公转周期
- **右侧科普信息面板**（展开状态）：宽面板，分三个区域——顶部真实影像图、中部科普文字（可滚动）、底部快捷数据指标

### 视图三：入场 Loading

- **全屏遮罩块**：纯黑背景，中央一颗极亮的粒子脉冲发光
- **进度提示块**：下方细长进度条 + "正在构建银河系..." 文字
- **展开瞬间**：Loading 淡出的同时粒子爆发展开，无缝衔接

### 设计细节

- 所有面板采用 `backdrop-blur-xl bg-black/30 border border-white/10` 的毛玻璃风格
- 文字使用发光 text-shadow 增强可读性
- 标签使用 CSS animation 实现呼吸灯闪烁效果吸引注意力
- 行星数据卡片悬停时微微上浮 + 发光边框增强
- 颜色以深蓝黑为底，搭配青色(#00D4FF)、琥珀色(#FFB800)、品红(#FF006E) 作为强调色

### Skill

- **modern-web-app**
- Purpose: 初始化 React + TypeScript + Vite + Tailwind CSS + shadcn/ui 项目基础骨架
- Expected outcome: 生成完整的项目目录结构和配置文件，可直接在其上开发 Three.js 银河系功能
- **ui-ux-pro-max**
- Purpose: 生成针对"太空/宇宙/科学可视化"类型产品的完整设计系统（配色方案、排版、组件规范）
- Expected output: 设计系统指南文档，指导后续 UI 实现的视觉一致性
- **lucide-icons**
- Purpose: 下载项目所需的 SVG 图标（导航箭头、缩放、信息、设置、返回、播放等图标）
- Expected outcome: `src/icons/` 目录下包含所有必需的高质量矢量图标