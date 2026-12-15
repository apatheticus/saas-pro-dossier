export function Pagination({ page = 1, pages = 5, onChange, style }) {
  const nums = [];
  for (let i = 1; i <= pages; i++) {
    if (pages > 7 && i > 2 && i < pages - 1 && Math.abs(i - page) > 1) {
      if (nums[nums.length - 1] !== '…') nums.push('…');
    } else nums.push(i);
  }
  const btn = (content, active, disabled, key, target) => (
    <button key={key} disabled={disabled || content === '…'}
      onClick={() => onChange && target && onChange(target)}
      style={{ minWidth: 32, height: 32, padding: '0 6px', borderRadius: 'min(10px, var(--radius-max))', cursor: disabled || content === '…' ? 'default' : 'pointer',
        border: active ? 'none' : '1px solid var(--border-subtle)',
        background: active ? 'var(--fill-brand)' : 'var(--surface-raised)',
        color: active ? 'var(--text-on-brand)' : disabled ? 'var(--ink-300)' : 'var(--ink-600)',
        fontFamily: 'var(--font-sans)', fontSize: 12.5, fontWeight: 600,
        boxShadow: active ? 'var(--glow-brand)' : 'var(--shadow-xs)',
        transition: 'all var(--dur-fast) var(--ease-out)' }}>{content}</button>
  );
  return (
    <div style={{ display: 'inline-flex', gap: 6, alignItems: 'center', ...style }}>
      {btn('‹', false, page === 1, 'prev', page - 1)}
      {nums.map((num, i) => btn(num, num === page, false, 'p' + i, typeof num === 'number' ? num : null))}
      {btn('›', false, page === pages, 'next', page + 1)}
    </div>
  );
}
