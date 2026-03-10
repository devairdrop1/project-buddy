'use client';

export default function Badge({ text, variant = 'default' }) {
  const variants = {
    default: { bg: 'rgba(94, 106, 210, 0.1)', color: '#5E6AD2', border: 'rgba(94, 106, 210, 0.2)' },
    teal: { bg: 'rgba(0, 201, 167, 0.1)', color: '#00C9A7', border: 'rgba(0, 201, 167, 0.2)' },
    orange: { bg: 'rgba(249, 115, 22, 0.1)', color: '#F97316', border: 'rgba(249, 115, 22, 0.2)' },
    purple: { bg: 'rgba(139, 92, 246, 0.1)', color: '#8B5CF6', border: 'rgba(139, 92, 246, 0.2)' },
    green: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10B981', border: 'rgba(16, 185, 129, 0.2)' },
  };

  const statusMap = {
    Building: 'teal',
    Ideation: 'orange',
    Launched: 'default',
  };

  const v = variants[statusMap[text] || variant] || variants.default;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: '20px',
        fontSize: '11px',
        fontWeight: 600,
        background: v.bg,
        color: v.color,
        border: `1px solid ${v.border}`,
        letterSpacing: '0.02em',
        lineHeight: 1.4,
      }}
    >
      {text}
    </span>
  );
}
