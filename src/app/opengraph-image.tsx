import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = 'AC Repair in Kakinada — Inti Tarun Services';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #0B192C 0%, #0F2942 60%, #0284C7 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            fontSize: '24px',
            fontWeight: 700,
            color: '#38BDF8',
          }}
        >
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '999px',
              background: '#14B8A6',
            }}
          />
          <span>Inti Tarun Services • acrepairinkakinada.taruninti.in</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
            }}
          >
            AC Repair in Kakinada
          </div>
          <div style={{ fontSize: '28px', color: '#CBD5E1', lineHeight: 1.4 }}>
            Connecting you with independent local AC technicians for repair, cleaning, installation
            &amp; maintenance.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '24px',
            fontSize: '22px',
            fontWeight: 700,
          }}
        >
          <span
            style={{
              background: '#0F766E',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: '12px',
            }}
          >
            Request via WhatsApp
          </span>
          <span
            style={{
              background: 'rgba(255,255,255,0.12)',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: '12px',
            }}
          >
            Direct Quotes With Technicians
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
