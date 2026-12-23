import { STACK } from '../lib/site'
import StackIcon from '../lib/stackIcons.jsx'

export default function Stack() {
  return (
    <div className="page">
      <h1 className="section-title">stack</h1>
      <p className="section-sub">Tools I use, grouped by what they do.</p>
      {STACK.map((group) => (
        <section className="stack-group" key={group.label}>
          <h2 className="stack-label">{group.label}</h2>
          <div className="stack-grid">
            {group.items.map((item) => (
              <div
                className="stack-item"
                key={`${group.label}-${item.name}`}
                style={{
                  '--tone': item.tone,
                  '--plate': item.plate,
                }}
              >
                <span className="stack-mark">
                  <StackIcon name={item.icon} />
                </span>
                <span className="stack-name">{item.name}</span>
                <span className="stack-tick" aria-hidden="true">
                  ·
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
