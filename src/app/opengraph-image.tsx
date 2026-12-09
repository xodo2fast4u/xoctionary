import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#050505',
        padding: '80px',
        fontFamily: 'monospace',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: 56,
          color: '#f4f4f0',
          letterSpacing: '-2px',
        }}
      >
        xoctionary
        <span style={{ color: '#e5737a', fontSize: 24, marginLeft: '4px' }}>+</span>
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: '30px',
          fontSize: 28,
          color: '#8a8a8a',
          maxWidth: '780px',
        }}
      >
        A small English dictionary REST API
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          marginTop: 'auto',
          border: '1px solid #242424',
          background: '#0e0e0e',
          padding: '28px 32px',
          fontSize: 22,
        }}
      >
        <div style={{ display: 'flex', color: '#e5737a' }}>
          GET
          <span style={{ color: '#bcbcbc', marginLeft: '12px' }}>/xpi/v1/words/serendipity</span>
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
