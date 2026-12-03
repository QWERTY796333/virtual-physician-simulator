import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const stages = ['医学生', '实习医生', '初级医生', '进阶医生']

const modeCards = [
  {
    to: '/clinical',
    icon: 'clinical',
    label: '临床模式',
    title: '在病例中练习临床决策',
    description: '从采集病史、分析病情到模拟干预，在四个职业阶段中逐步提升综合分析能力。',
    meta: '4 个教学病例 · 四维评价',
  },
  {
    to: '/research',
    icon: 'research',
    label: '科研模式',
    title: '在实验中理解生理机制',
    description: '调整心率、血容量、收缩能力与血管张力，用参数扫描曲线探索变量之间的关系。',
    meta: '3 个科研课题 · 实验记录',
  },
]

const loopSteps = [
  { title: '临床接诊', text: '发现值得研究的问题' },
  { title: '科研实验', text: '调整变量并记录结果' },
  { title: '知识解锁', text: '形成机制解释' },
  { title: '临床进阶', text: '返回更复杂的挑战' },
]

export default function Home() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="医生职业成长模拟"
        title="从医学生到进阶医生"
        description="以临床决策和科研探索为主线，在安全的教学环境中理解心血管生理机制。"
        badge={{ label: '项目骨架已就绪', tone: 'green' }}
      />

      <section className="home-hero panel">
        <div className="home-hero__copy">
          <StatusBadge tone="blue">Virtual Physician Simulator</StatusBadge>
          <h2>让每一次临床判断，都有机制可循。</h2>
          <p>
            接诊虚构病例、观察生理指标、设计模拟干预，再进入实验室验证你的想法。
            临床与科研相互推动，构成完整的成长闭环。
          </p>
          <div className="button-row">
            <Link to="/clinical" className="button button--primary">
              进入临床模拟
              <Icon name="arrow" size={18} />
            </Link>
            <Link to="/model" className="button button--secondary">
              了解教学模型
            </Link>
          </div>
        </div>
        <div className="growth-map" aria-label="四个职业成长阶段">
          <div className="growth-map__core">
            <Icon name="heart" size={34} />
            <span>职业成长</span>
          </div>
          {stages.map((stage, index) => (
            <div className={`growth-map__stage growth-map__stage--${index + 1}`} key={stage}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {stage}
            </div>
          ))}
        </div>
      </section>

      <section className="summary-strip" aria-label="项目内容规模">
        <div><strong>4</strong><span>职业阶段</span></div>
        <div><strong>4</strong><span>教学病例</span></div>
        <div><strong>3</strong><span>科研课题</span></div>
        <div><strong>2</strong><span>核心模式</span></div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">双模式学习</span>
            <h2>临床与科研，相互驱动</h2>
          </div>
          <p>从真实问题出发，用实验建立解释，再回到临床挑战。</p>
        </div>
        <div className="mode-grid">
          {modeCards.map((mode) => (
            <Link to={mode.to} className="mode-card panel" key={mode.to}>
              <div className="mode-card__top">
                <span className="mode-card__icon"><Icon name={mode.icon} size={24} /></span>
                <StatusBadge tone="amber">开发中</StatusBadge>
              </div>
              <span className="mode-card__label">{mode.label}</span>
              <h3>{mode.title}</h3>
              <p>{mode.description}</p>
              <div className="mode-card__footer">
                <span>{mode.meta}</span>
                <Icon name="arrow" size={19} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="panel loop-panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">成长闭环</span>
            <h2>学习不是单次答题，而是持续验证</h2>
          </div>
        </div>
        <div className="loop-flow">
          {loopSteps.map((step, index) => (
            <div className="loop-flow__item" key={step.title}>
              <span className="loop-flow__number">{index + 1}</span>
              <div><strong>{step.title}</strong><small>{step.text}</small></div>
              {index < loopSteps.length - 1 ? <Icon name="arrow" size={18} /> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="development-note">
        <Icon name="clock" size={21} />
        <div>
          <strong>当前进度：第 1 天 / 共 10 天</strong>
          <p>已完成项目骨架、统一导航和五个页面框架。病例、模型计算、评价与实验逻辑将在后续开发日接入。</p>
        </div>
      </section>
    </div>
  )
}
