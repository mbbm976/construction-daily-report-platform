export type Tone = 'ok' | 'warning' | 'critical' | 'neutral'

export const statusToneClass: Record<Tone, string> = {
  ok: 'inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700',
  warning:
    'inline-flex items-center rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700',
  critical:
    'inline-flex items-center rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-rose-700',
  neutral:
    'inline-flex items-center rounded-full bg-slate-200 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700',
}

export const dashboardDemoData = {
  filters: {
    project: 'North Ridge Project',
    period: '15 Jun 2026 • Daily report cycle',
  },
  kpis: [
    {
      label: 'Reports submitted',
      value: '18 / 21',
      delta: '+3 vs yesterday',
      tone: 'ok' as const,
      note: 'Coverage is improving across active crews.',
    },
    {
      label: 'Pending approvals',
      value: '5 items',
      delta: '2 overdue',
      tone: 'warning' as const,
      note: 'Supervisor and client review queue needs attention.',
    },
    {
      label: 'Open actions',
      value: '9 open',
      delta: '4 critical',
      tone: 'critical' as const,
      note: 'Management follow-up is required on delays and evidence gaps.',
    },
    {
      label: 'Progress vs plan',
      value: '68% / 72%',
      delta: 'Improved by 2%',
      tone: 'neutral' as const,
      note: 'Actual progress is slightly below the planned rate this week.',
    },
  ],
  approvals: [
    {
      contractor: 'Skyline Civil',
      status: 'Submitted',
      tone: 'ok' as const,
      responsible: 'Site Engineer',
      note: 'Daily report received before 16:00.',
    },
    {
      contractor: 'Atlas Mining',
      status: 'Missing report',
      tone: 'critical' as const,
      responsible: 'Shift Supervisor',
      note: 'No submission received for the current shift.',
    },
    {
      contractor: 'Northline Works',
      status: 'Pending supervisor',
      tone: 'warning' as const,
      responsible: 'PM Office',
      note: 'Ready for review after HSE checklist confirmation.',
    },
    {
      contractor: 'Crown Earthworks',
      status: 'Pending client review',
      tone: 'neutral' as const,
      responsible: 'Client Rep.',
      note: 'Quality notes are attached and waiting for sign-off.',
    },
  ],
  progress: {
    planned: 72,
    actual: 68,
    productivityRisk: 'Moderate progress risk',
    riskTone: 'warning' as const,
    notes: ['Planned progress is ahead of the weekly target on earthworks.', 'Actual output remains below plan due to two equipment delays.'],
  },
  hse: {
    observations: 11,
    incidents: 2,
    critical: 1,
    tone: 'critical' as const,
    note: 'Critical issue requires management review and corrective closure.',
  },
  qaqc: {
    inspections: 7,
    ncr: 3,
    evidence: '82% complete',
    tone: 'warning' as const,
    note: 'Photo evidence is incomplete for two inspection packages.',
  },
  actions: {
    open: 9,
    overdue: 4,
    delays: 3,
    tone: 'critical' as const,
    note: 'Overdue actions are concentrated in QA/QC and equipment readiness.',
  },
}
