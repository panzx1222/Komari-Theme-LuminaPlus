/** 占比按汇总值计算，排序和筛选展示顺序不改变分母。 */
export function ShareBar({ value, total, label }: { value: number; total: number; label: string }) {
  if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(value) || value < 0) return null;
  const percent = Math.min(100, (value / total) * 100);
  const text = percent > 0 && percent < 0.1 ? "<0.1%" : percent.toFixed(1) + "%";
  return (
    <span className="share-bar" title={label + " " + text}>
      <span className="metric-track" aria-hidden><span style={{ width: percent + "%" }} /></span>
      <span className="sr-only">{label}</span>{text}
    </span>
  );
}
