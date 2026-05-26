# Smart To-Do 设计系统

## 产品定位
- **类型**: 生产力工具 (Productivity Tool)
- **平台**: Electron 桌面应用
- **受众**: 需要管理日程和待办事项的用户
- **风格关键词**: 玻璃拟态 (Glassmorphism)、极简、现代、柔和

## 设计语言

### 视觉风格: Glassmorphism (玻璃拟态)
- 半透明背景 (70-90% 不透明度)
- 背景模糊效果 (backdrop-blur: 20-24px)
- 微妙的白色边框增强玻璃感
- 柔和的阴影营造层次感

### 色彩系统

#### 主色调
- **Primary Blue**: `#3B82F6` (blue-500) - 主要交互、按钮、强调
- **Primary Blue Dark**: `#2563EB` (blue-600) - 悬停状态
- **Primary Blue Light**: `#DBEAFE` (blue-100) - 背景高亮

#### 语义色彩
- **Success**: `#10B981` (emerald-500) - 成功状态、完成标记
- **Warning**: `#F59E0B` (amber-500) - 警告、中等优先级
- **Error**: `#EF4444` (red-500) - 错误、高优先级、删除
- **Info**: `#3B82F6` (blue-500) - 信息提示

#### 中性色
- **Background**: `rgba(255, 255, 255, 0.9)` - 玻璃背景
- **Surface**: `#FFFFFF` - 卡片表面
- **Text Primary**: `#1E293B` (slate-800) - 主要文本
- **Text Secondary**: `#64748B` (slate-500) - 次要文本
- **Text Tertiary**: `#94A3B8` (slate-400) - 辅助文本
- **Border**: `rgba(255, 255, 255, 0.4)` - 玻璃边框

#### 日程色彩 (柔和色调)
- Emerald: `bg-emerald-300/80 text-emerald-900`
- Blue: `bg-blue-300/80 text-blue-900`
- Purple: `bg-purple-300/80 text-purple-900`
- Yellow: `bg-yellow-300/80 text-yellow-900`
- Rose: `bg-rose-300/80 text-rose-900`
- Cyan: `bg-cyan-300/80 text-cyan-900`
- Orange: `bg-orange-300/80 text-orange-900`

### 字体系统

#### 字体栈
```
"HarmonyOS Sans",     /* 鸿蒙字体 - 现代感强 */
"PingFang SC",        /* 苹方 - macOS/iOS */
"SF Pro Display",     /* 苹果新字体 */
"Segoe UI Variable",  /* Windows 11 新字体 */
"Noto Sans SC",       /* Google 思源黑体 */
-apple-system,        /* 系统默认 */
system-ui,
sans-serif
```

#### 字体层级
| 层级 | 大小 | 字重 | 用途 |
|------|------|------|------|
| Display | 24-30px | 800 (extrabold) | 时间显示 |
| Headline | 18-20px | 700 (bold) | 标题、用户名 |
| Title | 14-16px | 600 (semibold) | 卡片标题、区块标题 |
| Body | 13-14px | 400 (normal) | 正文内容 |
| Caption | 10-12px | 500 (medium) | 标签、时间、辅助信息 |

### 间距系统 (4pt 基线)

| Token | 值 | 用途 |
|-------|-----|------|
| space-1 | 4px | 图标内边距、极小间距 |
| space-2 | 8px | 紧凑元素间距 |
| space-3 | 12px | 默认元素间距 |
| space-4 | 16px | 卡片内边距 |
| space-5 | 20px | 区块间距 |
| space-6 | 24px | 大区块间距 |
| space-8 | 32px | 页面级间距 |

### 圆角系统

| Token | 值 | 用途 |
|-------|-----|------|
| radius-sm | 8px | 小按钮、标签 |
| radius-md | 12px | 输入框、小卡片 |
| radius-lg | 16px | 卡片、容器 |
| radius-xl | 20px | 大卡片、模态框 |
| radius-2xl | 24-32px | 主窗口、悬浮面板 |
| radius-full | 9999px | 圆形按钮、头像 |

### 阴影系统

| Token | 值 | 用途 |
|-------|-----|------|
| shadow-sm | `0 1px 2px rgba(0,0,0,0.05)` | 小元素 |
| shadow | `0 1px 3px rgba(0,0,0,0.1)` | 卡片默认 |
| shadow-md | `0 4px 6px -1px rgba(0,0,0,0.1)` | 悬浮卡片 |
| shadow-lg | `0 10px 15px -3px rgba(0,0,0,0.1)` | 下拉菜单 |
| shadow-xl | `0 20px 25px -5px rgba(0,0,0,0.1)` | 模态框 |
| shadow-2xl | `0 25px 50px -12px rgba(0,0,0,0.25)` | 主窗口 |

### 动效系统

#### 时长
- **Instant**: 0ms - 即时响应
- **Fast**: 150ms - 微交互 (按钮悬停)
- **Normal**: 200-300ms - 状态切换
- **Slow**: 400-500ms - 页面过渡

#### 缓动函数
- **ease-out**: 进入动画 (从快到慢)
- **ease-in**: 退出动画 (从慢到快)
- **spring**: 弹性效果 (模态框、卡片)

#### 常用动画
- `fade-in`: opacity 0 → 1
- `slide-up`: translateY(20px) → translateY(0)
- `scale-in`: scale(0.95) → scale(1)
- `stagger`: 列表项依次出现 (间隔 30-50ms)

### 玻璃拟态规范

#### 玻璃卡片
```css
.glass {
  background: rgba(255, 255, 255, 0.7-0.9);
  backdrop-filter: blur(20-24px);
  -webkit-backdrop-filter: blur(20-24px);
  border: 1px solid rgba(255, 255, 255, 0.4);
}
```

#### 玻璃强度层级
- **Light**: 70% 不透明度 - 折叠状态
- **Medium**: 80% 不透明度 - 引用卡片
- **Strong**: 90-95% 不透明度 - 主内容区

## 组件规范

### 按钮

#### 主按钮
- 背景: blue-600
- 文字: white
- 圆角: 16px (rounded-2xl)
- 内边距: py-3.5 px-4
- 字重: font-bold
- 悬停: blue-700
- 禁用: opacity-50

#### 次按钮
- 背景: slate-500
- 文字: white
- 圆角: 16px
- 悬停: slate-600

#### 图标按钮
- 尺寸: 32-40px
- 圆角: full (圆形)
- 背景: slate-100/50
- 悬停: slate-200/50 或对应主题色

### 卡片

#### 任务卡片
- 背景: white
- 圆角: 20px (rounded-[1.25rem])
- 阴影: shadow-sm
- 悬停: shadow-md
- 内边距: p-4

#### 引用卡片
- 背景: white/80 + backdrop-blur
- 圆角: 16px
- 边框: border-white/40

### 输入框

- 背景: white
- 边框: border-slate-100
- 圆角: 16px (rounded-2xl)
- 内边距: px-4 py-3
- 聚焦: ring-2 ring-blue-500/50

## 可访问性规范

### 对比度
- 正文文本: 4.5:1 最小
- 大文本/按钮: 3:1 最小
- 所有颜色组合通过 WCAG AA

### 交互
- 触摸目标最小: 44×44px
- 按钮间间距: ≥8px
- 焦点状态: 可见的 focus ring

### 动效
- 支持 prefers-reduced-motion
- 动画时长不超过 500ms
- 提供即时反馈

## 响应式断点

| 断点 | 宽度 | 用途 |
|------|------|------|
| sm | 640px | 小屏手机 |
| md | 768px | 平板 |
| lg | 1024px | 小桌面 |
| xl | 1280px | 大桌面 |

## 反模式 (禁止)

- ❌ 使用 emoji 作为图标
- ❌ 混合多种视觉风格
- ❌ 阴影值随意设定
- ❌ 动画时长超过 500ms
- ❌ 触摸目标小于 44px
- ❌ 移除焦点环
- ❌ 仅通过颜色传递信息
- ❌ 水平滚动
