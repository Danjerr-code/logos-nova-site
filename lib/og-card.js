export function OgCard() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#080e1a',
        padding: '72px',
        color: '#ffffff',
      }}
    >
      <div style={{ display: 'flex', color: '#c9a84c', fontSize: 22, letterSpacing: 4 }}>
        LOGOS NOVA
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 52, fontWeight: 700, lineHeight: 1.15, maxWidth: 980 }}>
          AI Automation Consulting
        </div>
        <div style={{ display: 'flex', marginTop: 18, fontSize: 26, color: '#c8cdd8' }}>
          Federal and commercial clients. Austin, Texas.
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 22, color: '#9aa0b0' }}>Austin, Texas</div>
    </div>
  );
}
