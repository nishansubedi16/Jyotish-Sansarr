import type { ReactNode } from "react";
import type { Bilingual } from "../../types/api.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";

interface Props {
  name: Bilingual;
  price: Bilingual;
  /** "/ month" */
  period?: Bilingual;
  note: Bilingual;
  features: Bilingual[];
  featured?: boolean;
  badge?: Bilingual;
  /** the button at the bottom */
  action: ReactNode;
}

/** One card of the Premium page (Free, Monthly or Yearly) */
export default function PlanCard({ name, price, period, note, features, featured, badge, action }: Props) {
  const { lang, t } = usePrefs();
  return (
    <article className={"plan-card" + (featured ? " is-featured" : "")}>
      {badge && <span className="plan-badge">{badge[lang]}</span>}
      <h3 className="plan-name">{name[lang]}</h3>
      <div className="plan-price">
        <span>{t(price.en, price.ne)}</span>
        {period && <span className="plan-period">{period[lang]}</span>}
      </div>
      <p className="plan-note">{t(note.en, note.ne)}</p>
      <ul className="plan-features">{features.map((f) => <li key={f.en}>{f[lang]}</li>)}</ul>
      {action}
    </article>
  );
}
