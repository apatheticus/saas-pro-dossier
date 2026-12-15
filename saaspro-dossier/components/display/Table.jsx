export function Table({ columns = [], rows = [], dark, compact, style }) {
  const [hoverRow, setHoverRow] = React.useState(-1);
  const fg = dark ? 'var(--navy-text)' : 'var(--ink-800)';
  const dim = dark ? 'var(--navy-text-dim)' : 'var(--text-muted)';
  const line = dark ? 'var(--navy-line)' : 'var(--border-subtle)';
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-sans)', fontSize: 12.5, ...style }}>
      <thead>
        <tr>
          {columns.map((c, i) => (
            <th key={i} style={{ textAlign: c.align || 'left', padding: compact ? '6px 10px' : '9px 12px',
              fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
              color: dim, borderBottom: '1px solid ' + line }}>{c.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, ri) => (
          <tr key={ri}
            onMouseEnter={() => setHoverRow(ri)} onMouseLeave={() => setHoverRow(-1)}
            style={{ background: hoverRow === ri ? (dark ? 'rgba(255,255,255,0.05)' : 'var(--ink-050)') : 'transparent',
              transition: 'background var(--dur-fast) var(--ease-out)' }}>
            {columns.map((c, ci) => (
              <td key={ci} style={{ textAlign: c.align || 'left', padding: compact ? '7px 10px' : '11px 12px',
                color: c.mono ? (dark ? 'var(--navy-text)' : 'var(--ink-700)') : fg,
                fontFamily: c.mono ? 'var(--font-mono)' : 'inherit',
                fontWeight: ci === 0 ? 600 : 500,
                borderBottom: ri === rows.length - 1 ? 'none' : '1px solid ' + line }}>
                {typeof c.render === 'function' ? c.render(r) : r[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
