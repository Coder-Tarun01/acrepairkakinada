import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = 'AC Repair Kakinada — Certified AC, Heating & HVAC Specialists';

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
          <span>acrepairkakinada.taruninti.in</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '60px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
            }}
          >
            AC Repair, Installation &amp; HVAC Services in Kakinada
          </div>
          <div style={{ fontSize: '28px', color: '#CBD5E1', lineHeight: 1.4 }}>
            Same-day doorstep arrival in 60 mins • Split, Window &amp; Commercial HVAC • 30-Day
            Service Warranty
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
              background: '#14B8A6',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: '12px',
            }}
          >
            4.9 / 5 Google Rated
          </span>
          <span
            style={{
              background: 'rgba(255,255,255,0.12)',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: '12px',
            }}
          >
            Discuss Directly for Custom Quote
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
