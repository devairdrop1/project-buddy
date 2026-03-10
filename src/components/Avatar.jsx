'use client';

export default function Avatar({ emoji, color, size = 40, className = '' }) {
  return (
    <div
      className={`avatar ${className}`}
      style={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: size > 48 ? '20px' : '12px',
        background: color || '#5E6AD2',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.5,
        lineHeight: 1,
      }}
    >
      {emoji}
    </div>
  );
}
