import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const variables = [
  { symbol: 'HR', name: '心率', unit: '次/分', range: '45—120', baseline: '75' },
  { symbol: 'BV', name: '相对循环血容量', unit: '无量纲', range: '0.75—1.30', baseline: '1.00' },
  { symbol: 'C', name: '相对心肌收缩能力', unit: '无量纲', range: '0.70—1.30', baseline: '1.00' },
  { symbol: 'T', name: '相对小动脉张力', unit: '无量纲', range: '0.70—1.30', baseline: '1.00' },
]

const formulas = [
  { label: '容量响应', value: 'f(v) = clamp(0.35 + 0.65 × v, 0.35, 1.325)' },
  { label: '舒张时间', value: 'D(HR) = max(60 / HR - 0.30, 0.10)' },
  { label: '心率充盈系数', value: 'g(HR) = clamp(D(HR) / 0.50, 0.40, 1.15)' },
  { label: '每搏输出量', value: 'SV = clamp(70 × C × f(BV) × g(HR), 25, 120)' },
  { label: '心输出量', value: 'CO = HR × SV / 1000' },
  { label: '外周血管阻力', value: 'SVR = 18 × T' },
  { label: '平均动脉压', value: 'MAP = CO × SVR + 2' },
]

export default function ModelGuide() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Teaching Model"
        title="心血管简化模型"
        description="临床与科研共用同一个教学模型，用有限变量解释心率、血容量、收缩能力、血管阻力与血压之间的关系。"
        badge={{ label: '计算逻辑第 2 天实现', tone: 'amber' }}
      />

      <section className="model-disclaimer">
        <Icon name="shield" size={24} />
        <div>
          <strong>仅用于医学教学与机制探索</strong>
          <p>本模型不是完整的人体生理仿真，不用于诊断、真实药物剂量、临床处方或真实医疗决策。</p>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">输入变量</span>
            <h2>四个控制变量</h2>
          </div>
          <StatusBadge tone="blue">统一单位与边界</StatusBadge>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>符号</th><th>变量</th><th>单位</th><th>模拟范围</th><th>基线</th></tr>
            </thead>
            <tbody>
              {variables.map((variable) => (
                <tr key={variable.symbol}>
                  <td><code>{variable.symbol}</code></td>
                  <td>{variable.name}</td>
                  <td>{variable.unit}</td>
                  <td>{variable.range}</td>
                  <td>{variable.baseline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">计算关系</span>
            <h2>公式总览</h2>
          </div>
          <StatusBadge tone="neutral">尚未启用计算</StatusBadge>
        </div>
        <div className="formula-list">
          {formulas.map((formula) => (
            <div className="formula-row" key={formula.label}>
              <span>{formula.label}</span>
              <code>{formula.value}</code>
            </div>
          ))}
        </div>
        <p className="formula-note">基线 HR=75、BV=1、C=1、T=1 时，目标结果为 SV=70 mL/次、CO=5.25 L/分、SVR=18 mmHg·min/L、MAP=96.5 mmHg。</p>
      </section>

      <section className="model-info-grid">
        <article className="panel">
          <div className="section-heading"><div><span className="section-heading__eyebrow">Assumptions</span><h2>教学假设</h2></div></div>
          <ul className="info-list">
            <li>心动周期随 HR 变化，收缩时间固定为 0.30 秒。</li>
            <li>BV 是前负荷代理变量，不等于真实前负荷。</li>
            <li>SV 受血容量、收缩能力与心率充盈影响共同作用。</li>
            <li>MAP 使用 CO × SVR + CVP 的简化关系。</li>
          </ul>
        </article>
        <article className="panel">
          <div className="section-heading"><div><span className="section-heading__eyebrow">Limitations</span><h2>模型局限</h2></div></div>
          <ul className="info-list">
            <li>不模拟压力感受器反射和自主神经调节。</li>
            <li>不模拟静脉回流、心室顺应性和真实药物代谢。</li>
            <li>不包含复杂时间动态、多器官疾病或真实临床处方。</li>
            <li>极端参数结果只用于教学讨论，不代表真实人体反应。</li>
          </ul>
        </article>
      </section>

      <section className="development-note">
        <Icon name="clock" size={21} />
        <div>
          <strong>第 2 天工作</strong>
          <p>将公式实现为独立模型模块，并完成基线、心率扫描、BV 边界和保护范围测试。当前页面仅展示设计说明。</p>
        </div>
      </section>
    </div>
  )
}
