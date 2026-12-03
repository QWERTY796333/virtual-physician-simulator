import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const stages = [
  { name: '医学生', focus: '基础指标与单因素分析', state: '起始阶段' },
  { name: '实习医生', focus: '心率、SV 与 CO 的关系', state: '后续解锁' },
  { name: '初级医生', focus: 'SVR、CO 与 MAP 的联动', state: '后续解锁' },
  { name: '进阶医生', focus: '多因素综合与干预权衡', state: '后续解锁' },
]

const workflow = [
  { title: '病情浏览', text: '患者信息与初始指标' },
  { title: '补充观察', text: '选择进一步了解的信息' },
  { title: '分析预测', text: '识别异常并判断机制' },
  { title: '治疗模拟', text: '组合干预并观察变化' },
  { title: '评价复盘', text: '获得四维反馈' },
]

const metrics = [
  { symbol: 'HR', name: '心率', unit: '次/分' },
  { symbol: 'SV', name: '每搏输出量', unit: 'mL/次' },
  { symbol: 'CO', name: '心输出量', unit: 'L/分' },
  { symbol: 'SVR', name: '外周血管阻力', unit: 'mmHg·min/L' },
  { symbol: 'MAP', name: '平均动脉压', unit: 'mmHg' },
]

export default function Clinical() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Clinical Simulation"
        title="临床模拟"
        description="从医学生阶段开始，通过四个递进病例练习病情分析、干预设计和风险意识。"
        badge={{ label: '病例功能开发中', tone: 'amber' }}
        actions={<Link to="/model" className="button button--secondary">查看模型说明</Link>}
      />

      <section className="panel stage-panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">职业成长路径</span>
            <h2>四个阶段，逐步提升综合要求</h2>
          </div>
          <StatusBadge tone="blue">评价不会阻断推进</StatusBadge>
        </div>
        <div className="stage-grid">
          {stages.map((stage, index) => (
            <article className={`stage-card${index === 0 ? ' stage-card--active' : ''}`} key={stage.name}>
              <div className="stage-card__number">0{index + 1}</div>
              <h3>{stage.name}</h3>
              <p>{stage.focus}</p>
              <span>{stage.state}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">接诊流程</span>
            <h2>一次完整的临床决策</h2>
          </div>
        </div>
        <div className="workflow-list">
          {workflow.map((step, index) => (
            <div className="workflow-step" key={step.title}>
              <span>{index + 1}</span>
              <div><strong>{step.title}</strong><small>{step.text}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">核心观察指标</span>
            <h2>用统一指标连接临床与科研</h2>
          </div>
          <StatusBadge tone="neutral">等待模型接入</StatusBadge>
        </div>
        <div className="metric-grid">
          {metrics.map((metric) => (
            <article className="metric-card" key={metric.symbol}>
              <div><span>{metric.symbol}</span><small>{metric.name}</small></div>
              <strong>—</strong>
              <p>{metric.unit}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="development-note development-note--amber">
        <Icon name="clock" size={21} />
        <div>
          <strong>病例内容尚未接入</strong>
          <p>第 4 天将建立四个教学病例与接诊信息结构；第 5—6 天接入分析、干预、评分和复盘。当前页面不会生成虚构病例或模型结果。</p>
        </div>
      </section>
    </div>
  )
}
