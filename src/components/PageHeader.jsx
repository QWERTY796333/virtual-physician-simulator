import StatusBadge from './StatusBadge.jsx'

export default function PageHeader({ eyebrow, title, description, badge, actions }) {
  return (
    <header className="page-header">
      <div className="page-header__copy">
        <div className="page-header__eyebrow">
          <span>{eyebrow}</span>
          {badge ? <StatusBadge tone={badge.tone}>{badge.label}</StatusBadge> : null}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {actions ? <div className="page-header__actions">{actions}</div> : null}
    </header>
  )
}
