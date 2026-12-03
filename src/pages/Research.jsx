import Icon from '../components/Icon.jsx'
import ModelChart from '../components/ModelChart.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const topics = [
  { id: '01', title: '心率与心输出量', text: '观察 HR 变化如何通过 SV 影响 CO。' },
  { id: '02', title: '每搏输出量与循环血容量', text: '在固定其他条件时扫描 BV 对 SV 的影响。' },
  { id: '03', title: '外周血管阻力与血压', text: '结合 CO 与 SVR 的变化理解 MAP。' },
]

const parameters = [
  { symbol: 'HR', name: '心率', range: '45—120 次/分' },
  { symbol: 'BV', name: '相对循环血容量', range: '0.75—1.30' },
  { symbol: 'C', name: '相对心肌收缩能力', range: '0.70—1.30' },
  { symbol: 'T', name: '相对小动脉张力', range: '0.70—1.30' },
]

export default function Research() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Research Laboratory"
        title="科研实验室"
        description="通过参数扫描和实验对比理解生理机制，让临床中的疑问变成可以探索的问题。"
        badge={{ label: '实验逻辑开发中', tone: 'amber' }}
      />

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">研究课题</span>
            <h2>三个课题，围绕核心机制展开</h2>
          </div>
          <StatusBadge tone="neutral">第 7 天接入</StatusBadge>
        </div>
        <div className="topic-grid">
          {topics.map((topic) => (
            <article className="topic-card" key={topic.id}>
              <span>{topic.id}</span>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
              <small>计划课题</small>
            </article>
          ))}
        </div>
      </section>

      <section className="research-workspace">
        <div className="panel parameter-panel">
          <div className="section-heading">
            <div>
              <span className="section-heading__eyebrow">实验条件</span>
              <h2>控制变量</h2>
            </div>
          </div>
          <div className="parameter-list">
            {parameters.map((parameter) => (
              <div className="parameter-row" key={parameter.symbol}>
                <span className="parameter-row__symbol">{parameter.symbol}</span>
                <div><strong>{parameter.name}</strong><small>{parameter.range}</small></div>
                <StatusBadge tone="neutral">待接入</StatusBadge>
              </div>
            ))}
          </div>
          <p className="parameter-note">滑块、数值输入和边界保护将在模型计算接入后启用。</p>
        </div>

        <div className="panel chart-panel">
          <div className="section-heading">
            <div>
              <span className="section-heading__eyebrow">参数扫描</span>
              <h2>指标变化曲线</h2>
            </div>
            <StatusBadge tone="blue">Recharts 已配置</StatusBadge>
          </div>
          <ModelChart data={[]} series={[]} height={300} />
          <p className="chart-note">仅展示模型参数扫描结果，不生成虚构时间动态。</p>
        </div>
      </section>

      <section className="development-note development-note--amber">
        <Icon name="clock" size={21} />
        <div>
          <strong>实验记录与报告尚未开放</strong>
          <p>第 7 天接入参数扫描与保存功能，第 8 天接入两组比较、简要报告和科研成果解锁。</p>
        </div>
      </section>
    </div>
  )
}
