type Datum = { label: string; value: number; color?: string };
export default function StatusBarChart({ title, subtitle, data }: { title: string; subtitle: string; data: Datum[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const total = data.reduce((sum, d) => sum + d.value, 0);
  return <section className="panel analytics-panel">
    <div className="panel-head"><div><h3>{title}</h3><p>{subtitle}</p></div><span className="analytics-total">{total} total</span></div>
    <div className="analytics-chart" role="img" aria-label={`${title}: ${data.map(d => `${d.label} ${d.value}`).join(", ")}`}>
      {data.map((d) => <div className="analytics-row" key={d.label}>
        <div className="analytics-label"><span>{d.label}</span><b>{d.value}</b></div>
        <div className="analytics-track"><div className="analytics-bar" style={{ width: `${(d.value / max) * 100}%`, background: d.color || "#9b6b55" }} /></div>
      </div>)}
      {!total && <p className="analytics-empty">No appointment data available yet. Activity will appear here as bookings arrive.</p>}
    </div>
    <div className="analytics-footnote">Based on appointment records currently available in your dashboard.</div>
  </section>;
}
