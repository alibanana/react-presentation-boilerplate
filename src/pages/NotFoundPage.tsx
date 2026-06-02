import { useNavigate } from 'react-router-dom';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, sans-serif',
        gap: 24,
        padding: '0 24px',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 80, lineHeight: 1, fontWeight: 800, color: 'rgba(99,102,241,0.15)', letterSpacing: '-4px' }}>
        404
      </div>
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.85)', marginBottom: 8 }}>
          Page not found
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)', maxWidth: 320 }}>
          The URL you requested doesn't exist. Check the address or head back to the presentation.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '9px 20px',
            borderRadius: 8,
            border: 'none',
            background: 'var(--color-primary)',
            color: '#fff',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Go to presentation
        </button>
        <button
          onClick={() => navigate('/teleprompter')}
          style={{
            padding: '9px 20px',
            borderRadius: 8,
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'transparent',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Teleprompter
        </button>
      </div>
    </div>
  );
}
