export default function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-6 px-6 lg:px-12 py-2" style={{ maxWidth: '90rem', margin: '0 auto' }}>
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, var(--border))' }} />
      {label && (
        <span className="font-mono text-xs flex-shrink-0" style={{ color: 'var(--text-muted)', letterSpacing: '0.2em' }}>
          {label}
        </span>
      )}
      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, var(--border), transparent)' }} />
    </div>
  );
}
