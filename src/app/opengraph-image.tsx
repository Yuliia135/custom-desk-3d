import { ImageResponse } from 'next/og';

export const alt = 'DeskStudio - 3D Custom Desk Configurator';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1c1c22 60%, #064e3b 100%)',
          color: '#fafafa',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              border: '2px solid #10b981',
              color: '#34d399',
              fontSize: 32,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            3D
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>DeskStudio</div>
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, marginTop: 40, lineHeight: 1.1 }}>
          Design your desk in 3D
        </div>
        <div style={{ fontSize: 32, color: '#a3a3a3', marginTop: 24 }}>
          Size, materials, legs, RGB backlight - live price
        </div>
      </div>
    ),
    size
  );
}
