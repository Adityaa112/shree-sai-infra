import { stats } from '@/data/company';
import { useCountUp } from '@/hooks/useCountUp';
import './Stats.css';

function Stat({ value, suffix, label }: (typeof stats)[number]) {
  const { ref, value: n } = useCountUp<HTMLSpanElement>(value);
  return (
    <div className="stat">
      <p className="stat__num">
        <span ref={ref}>{n}</span>
        <em>{suffix}</em>
      </p>
      <p className="stat__label">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Key figures">
      <div className="container stats__grid">
        {stats.map((s) => (
          <Stat key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
