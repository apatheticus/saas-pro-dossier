export function FileUpload({ label = 'Upload files', hint = 'Drag & drop or click to browse', accept, multiple, onFiles, style }) {
  const [drag, setDrag] = React.useState(false);
  const [files, setFiles] = React.useState([]);
  const inputRef = React.useRef(null);
  const addFiles = list => { const arr = Array.from(list); setFiles(p => multiple ? [...p, ...arr] : arr.slice(0, 1)); onFiles && onFiles(arr); };
  const fmt = b => b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  return (
    <div style={{ fontFamily: 'var(--font-sans)', ...style }}>
      <div role="button" tabIndex={0} onClick={() => inputRef.current && inputRef.current.click()}
        onKeyDown={e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); inputRef.current && inputRef.current.click(); } }}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={e => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '26px 20px',
          borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'center',
          border: '1.5px dashed ' + (drag ? 'var(--brand-500)' : 'var(--border-control)'),
          background: drag ? 'var(--brand-050)' : 'var(--ink-050)',
          transform: drag ? 'scale(1.01)' : 'none',
          transition: 'all var(--dur-fast) var(--ease-out)' }}>
        <span style={{ width: 40, height: 40, borderRadius: 'min(12px, var(--radius-max))', background: 'var(--fill-brand)', color: 'var(--text-on-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--glow-brand)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        </span>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-800)' }}>{label}</span>
        <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{hint}</span>
        <input ref={inputRef} type="file" accept={accept} multiple={multiple} style={{ display: 'none' }}
          onChange={e => addFiles(e.target.files)} />
      </div>
      {files.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10 }}>
          {files.map((fl, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: 'var(--surface-card)',
              borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-xs)',
              animation: 'sp-fade-up var(--dur-base) var(--ease-enter) both' }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--brand-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              <span style={{ flex: 1, fontSize: 12.5, fontWeight: 600, color: 'var(--ink-700)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{fl.name}</span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{fmt(fl.size)}</span>
              <button onClick={e => { e.stopPropagation(); setFiles(p => p.filter((_, j) => j !== i)); }}
                style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14, lineHeight: 1, padding: 2 }}>×</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
