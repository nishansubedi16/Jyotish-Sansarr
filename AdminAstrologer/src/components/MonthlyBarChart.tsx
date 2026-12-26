type Point = { label: string; value: number };
export default function MonthlyBarChart({ title, subtitle, data }: { title: string; subtitle: string; data: Point[] }) {
  const max = Math.max(1, ...data.map((item) => item.value));
  const total = data.reduce((sum, item) => sum + item.value, 0);
  return <section className="panel monthly-panel">
    <div className="panel-head"><div><h3>{title}</h3><p>{subtitle}</p></div><span className="analytics-total">{total} bookings</span></div>
    <div className="monthly-chart" role="img" aria-label={`${title}: ${data.map((item) => `${item.label} ${item.value}`).join(", ")}`}>
      {data.map((item) => <div className="monthly-column" key={item.label}>
        <b>{item.value}</b>
        <div className="monthly-column-track"><div className="monthly-column-bar" style={{ height: `${Math.max(item.value ? 5 : 0, item.value / max * 100)}%` }} /></div>
        <span>{item.label}</span>
      </div>)}
      {!total && <p className="analytics-empty monthly-empty">No booking activity yet. Monthly activity will appear here when consultations are created.</p>}
    </div>
    <div className="analytics-footnote">Based on appointment creation dates in the current records.</div>
  </section>;
}
