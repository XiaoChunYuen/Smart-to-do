import {
  CalendarDays,
  Download,
  Layers3,
  LayoutPanelTop,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const downloadUrl = 'https://github.com/XiaoChunYuen/Smart-to-do/releases/latest';

const features = [
  {
    icon: Layers3,
    title: '桌面侧边助手',
    description: '轻量悬浮在桌面边缘，需要时展开，不打断当前工作流。',
  },
  {
    icon: CalendarDays,
    title: '待办与日程一体',
    description: '任务清单和日程安排放在同一块界面里，查看和录入都更顺手。',
  },
  {
    icon: ShieldCheck,
    title: '纯本地存储',
    description: '数据保存在本机，不依赖账号体系，也不需要额外联网配置。',
  },
  {
    icon: MonitorSmartphone,
    title: 'Windows 即装即用',
    description: '下载安装后从桌面快捷方式打开，不需要 Python 或开发环境。',
  },
];

const scenarios = [
  '学生整理每天作业、DDL 和上课安排',
  '个人管理零散待办、固定日程和临时提醒',
  '希望保留桌面效率感，但不想使用重型项目管理工具的用户',
];

export default function ShowcaseApp() {
  return (
    <main className="showcase-page">
      <section className="hero section">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={16} />
            <span>Smart To-Do for Windows</span>
          </div>
          <h1>桌面待办与日程，一打开就进入状态。</h1>
          <p className="lead">
            轻量悬浮、本地存储、Windows 即装即用。它不是一套复杂系统，而是一个足够顺手的桌面效率面板。
          </p>
          <div className="cta-row">
            <a className="primary-button" href={downloadUrl} target="_blank" rel="noreferrer">
              <Download size={18} />
              <span>下载 Windows 版</span>
            </a>
            <a className="secondary-button" href="#developer-story">
              了解项目实现
            </a>
          </div>
        </div>

        <div className="hero-visual glass-card">
          <div className="window-shell">
            <div className="window-topbar">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
            <div className="window-body">
              <div className="mock-header">
                <div>
                  <p className="mock-date">5月26日 周二</p>
                  <h3>智能待办</h3>
                </div>
                <div className="mock-time">21:35</div>
              </div>
              <div className="mock-section">
                <div className="section-title">待办</div>
                <div className="task-pill high">完成展示页设计</div>
                <div className="task-pill medium">整理发布流程</div>
                <div className="task-pill low">补充 Release 文案</div>
              </div>
              <div className="mock-section">
                <div className="section-title">日程</div>
                <div className="schedule-card blue">
                  <span>09:00 - 10:00</span>
                  <strong>产品结构梳理</strong>
                </div>
                <div className="schedule-card gold">
                  <span>14:00 - 15:30</span>
                  <strong>Windows 安装包测试</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="kicker">核心特点</p>
          <h2>把常用能力做到刚刚好</h2>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="feature-card glass-card">
              <div className="icon-wrap">
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-section">
        <div>
          <p className="kicker">使用场景</p>
          <h2>适合想要轻量效率工具的人</h2>
          <ul className="scenario-list">
            {scenarios.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="glass-card folded-preview">
          <div className="folded-strip" />
          <div>
            <h3>折叠态也保留存在感</h3>
            <p>
              窗口可以收成一条窄侧边，留在桌面边缘，需要时再展开，不会一直占据注意力。
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="kicker">界面展示</p>
          <h2>同一套视觉语言，兼顾轻盈与可读性</h2>
        </div>
        <div className="gallery-grid">
          <article className="gallery-card glass-card">
            <LayoutPanelTop size={20} />
            <h3>主界面</h3>
            <p>任务与日程合并在一个纵向面板里，打开就能进入当天状态。</p>
          </article>
          <article className="gallery-card glass-card">
            <Layers3 size={20} />
            <h3>折叠状态</h3>
            <p>收起后只保留极窄入口，适合需要时快速呼出。</p>
          </article>
          <article className="gallery-card glass-card">
            <CalendarDays size={20} />
            <h3>添加面板</h3>
            <p>任务和日程录入拆成两个清晰入口，减少操作负担。</p>
          </article>
        </div>
      </section>

      <section id="developer-story" className="section developer-section">
        <div className="section-heading">
          <p className="kicker">开发者视角</p>
          <h2>这是一个被打磨成产品形态的个人项目</h2>
        </div>
        <div className="developer-grid">
          <div className="glass-card dev-card">
            <h3>技术栈</h3>
            <p>Electron、React、TypeScript、Vite、Tailwind CSS、Zustand</p>
          </div>
          <div className="glass-card dev-card">
            <h3>设计思路</h3>
            <p>把待办应用做得更像桌面工具，而不是浏览器页面套壳，强调顺手和低摩擦。</p>
          </div>
          <div className="glass-card dev-card">
            <h3>当前方向</h3>
            <p>聚焦 Windows 单平台发布，把安装、打开、分享和展示整成一条顺畅路径。</p>
          </div>
        </div>
      </section>

      <section className="section download-section">
        <div className="glass-card download-card">
          <h2>下载安装后，直接从桌面打开</h2>
          <p>当前版本面向 Windows。安装完成后可从桌面快捷方式或开始菜单启动。</p>
          <div className="download-meta">
            <span>系统要求：Windows 10 / 11</span>
            <span>运行方式：本地桌面应用</span>
          </div>
          <a className="primary-button" href={downloadUrl} target="_blank" rel="noreferrer">
            <Download size={18} />
            <span>前往下载</span>
          </a>
        </div>
      </section>
    </main>
  );
}
