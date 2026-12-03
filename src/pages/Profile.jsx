import EmptyState from '../components/EmptyState.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const abilities = [
  { name: '临床分析', text: '关键异常与病情判断' },
  { name: '机制理解', text: '生理变量之间的关系' },
  { name: '干预设计', text: '方案合理性与组合权衡' },
  { name: '风险意识', text: '风险识别与复评安排' },
  { name: '科研探索', text: '实验记录与结论质量' },
]

export default function Profile() {
  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Growth Profile"
        title="个人档案"
        description="记录临床分析、机制理解、干预设计和科研探索的成长，并回顾最近的学习成果。"
        badge={{ label: '等待学习记录', tone: 'neutral' }}
      />

      <section className="panel profile-hero">
        <div className="profile-hero__identity">
          <span className="avatar avatar--large">医</span>
          <div>
            <span className="section-heading__eyebrow">当前职业阶段</span>
            <h2>医学生</h2>
            <p>完成首个教学病例与科研课题后，进入实习医生阶段。</p>
          </div>
        </div>
        <div className="profile-hero__progress">
          <div><span>职业进度</span><strong>0 / 4 阶段</strong></div>
          <div className="progress-track"><span style={{ width: '0%' }} /></div>
          <small>进度将根据病例和科研成果自动更新</small>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <span className="section-heading__eyebrow">能力画像</span>
            <h2>五个维度记录成长</h2>
          </div>
          <StatusBadge tone="neutral">暂无评分</StatusBadge>
        </div>
        <div className="ability-grid">
          {abilities.map((ability) => (
            <article className="ability-card" key={ability.name}>
              <div><strong>{ability.name}</strong><span>待评估</span></div>
              <p>{ability.text}</p>
              <div className="progress-track"><span style={{ width: '0%' }} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-records">
        <article className="panel record-panel">
          <div className="section-heading">
            <div>
              <span className="section-heading__eyebrow">Clinical History</span>
              <h2>最近病例</h2>
            </div>
            <Icon name="clinical" size={21} />
          </div>
          <EmptyState
            icon="clinical"
            title="还没有病例记录"
            description="完成教学病例后，这里会显示四维评价、支持等级和关键反馈。"
          />
        </article>

        <article className="panel record-panel">
          <div className="section-heading">
            <div>
              <span className="section-heading__eyebrow">Research Achievements</span>
              <h2>科研成果</h2>
            </div>
            <Icon name="research" size={21} />
          </div>
          <EmptyState
            icon="research"
            title="还没有科研成果"
            description="完成科研课题后，这里会显示最佳评价、实验结论和解锁知识。"
          />
        </article>

        <article className="panel record-panel record-panel--wide">
          <div className="section-heading">
            <div>
              <span className="section-heading__eyebrow">Unlock Timeline</span>
              <h2>解锁记录</h2>
            </div>
            <Icon name="spark" size={21} />
          </div>
          <EmptyState
            icon="spark"
            title="解锁时间线尚未开始"
            description="知识、课题、病例和职业阶段的解锁过程将按时间记录在这里。"
          />
        </article>
      </section>
    </div>
  )
}
