import {
  Activity,
  AlertTriangle,
  BarChart3,
  Building2,
  ClipboardCheck,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import { dashboardDemoData, statusToneClass } from '../features/dashboard/dashboardDemoData'

function DashboardPage() {
  const { filters, kpis, approvals, progress, hse, qaqc, actions } = dashboardDemoData

  return (
    <main className="app-shell dashboard-shell">
      <section className="hero-card dashboard-hero-card">
        <div className="hero-badge">
          <Building2 size={16} />
          Stage 2.8 • Dashboard / Reporting UI Foundation
        </div>

        <div className="hero-content dashboard-hero-content">
          <div>
            <h1>Project control dashboard</h1>
            <p>
              Operational pulse for submissions, approvals, HSE, QA/QC, quantity progress, and management attention.
            </p>
            <p className="demo-note">Demo data only • local placeholder content for dashboard UI foundation.</p>
          </div>

          <aside className="filter-panel" aria-label="Project filter summary">
            <div className="filter-chip">Project: {filters.project}</div>
            <div className="filter-chip">Cycle: {filters.period}</div>
            <div className="filter-chip accent">Status: Live demo view</div>
          </aside>
        </div>
      </section>

      <section className="dashboard-grid dashboard-grid--kpi">
        {kpis.map((item) => (
          <article key={item.label} className="metric-card">
            <div className="metric-card__header">
              <span className="metric-label">{item.label}</span>
              <span className={statusToneClass[item.tone]}>{item.tone}</span>
            </div>
            <strong className="metric-value">{item.value}</strong>
            <p className="metric-delta">{item.delta}</p>
            <p className="metric-note">{item.note}</p>
          </article>
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid--main">
        <article className="panel-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">Operational pulse</p>
              <h2>Submission & approval status</h2>
            </div>
            <button type="button" className="ghost-button">Review reports</button>
          </div>

          <div className="approval-list">
            {approvals.map((item) => (
              <article key={`${item.contractor}-${item.status}`} className="approval-row">
                <div>
                  <strong>{item.contractor}</strong>
                  <p>{item.note}</p>
                </div>
                <div className="approval-meta">
                  <span className={statusToneClass[item.tone]}>{item.status}</span>
                  <small>{item.responsible}</small>
                </div>
              </article>
            ))}
          </div>
        </article>

        <article className="panel-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">Project control</p>
              <h2>Quantity & progress summary</h2>
            </div>
            <span className={statusToneClass[progress.riskTone]}>Progress risk</span>
          </div>

          <div className="progress-summary">
            <div>
              <span>Planned</span>
              <strong>{progress.planned}%</strong>
            </div>
            <div>
              <span>Actual</span>
              <strong>{progress.actual}%</strong>
            </div>
            <div>
              <span>Variance</span>
              <strong>{progress.planned - progress.actual}%</strong>
            </div>
          </div>

          <div className="progress-bars" aria-label="Progress comparison bars">
            <div>
              <label>Planned progress</label>
              <div className="progress-bar-track"><span style={{ width: `${progress.planned}%` }} /></div>
            </div>
            <div>
              <label>Actual progress</label>
              <div className="progress-bar-track"><span className="actual" style={{ width: `${progress.actual}%` }} /></div>
            </div>
          </div>

          <p className="metric-note">{progress.productivityRisk}</p>
          <ul className="bullet-list">
            {progress.notes.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
        </article>
      </section>

      <section className="dashboard-grid dashboard-grid--secondary">
        <article className="panel-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">HSE</p>
              <h2>Safety overview</h2>
            </div>
            <ShieldAlert className="panel-icon" />
          </div>
          <div className="mini-grid">
            <div className="mini-stat"><span>Observations</span><strong>{hse.observations}</strong></div>
            <div className="mini-stat"><span>Incidents</span><strong>{hse.incidents}</strong></div>
            <div className="mini-stat"><span>Critical</span><strong>{hse.critical}</strong></div>
          </div>
          <p className="metric-note">{hse.note}</p>
        </article>

        <article className="panel-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">QA/QC</p>
              <h2>Quality & evidence</h2>
            </div>
            <ClipboardCheck className="panel-icon" />
          </div>
          <div className="mini-grid">
            <div className="mini-stat"><span>Inspections</span><strong>{qaqc.inspections}</strong></div>
            <div className="mini-stat"><span>NCRs</span><strong>{qaqc.ncr}</strong></div>
            <div className="mini-stat"><span>Evidence</span><strong>{qaqc.evidence}</strong></div>
          </div>
          <p className="metric-note">{qaqc.note}</p>
        </article>

        <article className="panel-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">Actions</p>
              <h2>Delays & follow-up</h2>
            </div>
            <AlertTriangle className="panel-icon" />
          </div>
          <div className="mini-grid">
            <div className="mini-stat"><span>Open actions</span><strong>{actions.open}</strong></div>
            <div className="mini-stat"><span>Overdue</span><strong>{actions.overdue}</strong></div>
            <div className="mini-stat"><span>Delays</span><strong>{actions.delays}</strong></div>
          </div>
          <p className="metric-note">{actions.note}</p>
        </article>
      </section>

      <section className="dashboard-grid dashboard-grid--footer">
        <article className="panel-card compact-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">Reporting</p>
              <h2>Trend context</h2>
            </div>
            <TrendingUp className="panel-icon" />
          </div>
          <p className="metric-note">Progress trend, HSE trend, and action closure trend placeholders are ready for future chart integration.</p>
        </article>

        <article className="panel-card compact-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">Management view</p>
              <h2>Action-ready summary</h2>
            </div>
            <BarChart3 className="panel-icon" />
          </div>
          <div className="action-pills">
            <button type="button" className="ghost-button">View actions</button>
            <button type="button" className="ghost-button">View evidence</button>
            <button type="button" className="ghost-button">Review HSE</button>
          </div>
        </article>
      </section>

      <section className="dashboard-grid dashboard-grid--footer">
        <article className="panel-card compact-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">Current status</p>
              <h2>Project health</h2>
            </div>
            <Activity className="panel-icon" />
          </div>
          <p className="metric-note">On-track overview with placeholder data for the next visualisation phase.</p>
          <div className="status-row">
            <span className={statusToneClass.ok}>On track</span>
            <span className={statusToneClass.warning}>Needs review</span>
            <span className={statusToneClass.critical}>Critical</span>
          </div>
        </article>

        <article className="panel-card compact-card">
          <div className="panel-card__header">
            <div>
              <p className="eyebrow">Foundation</p>
              <h2>Local demo only</h2>
            </div>
            <ShieldCheck className="panel-icon" />
          </div>
          <p className="metric-note">This dashboard uses only local placeholder data and does not alter reports, storage, auth, or backend logic.</p>
        </article>
      </section>
    </main>
  )
}

export default DashboardPage
