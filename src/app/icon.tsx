import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';

export const size = {
  width: 96,
  height: 96,
};

export const contentType = 'image/png';

export default function Icon() {
  const logoPath = path.join(process.cwd(), 'public', 'my logo.png');
  const logoBase64 = fs.readFileSync(logoPath).toString('base64');
  const logoSrc = `data:image/png;base64,${logoBase64}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '96px',
          height: '96px',
          display: 'flex',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '18px',
          backgroundColor: '#000000',
        }}
      >
        <img
          src={logoSrc}
          alt="AC Repair Kakinada"
          width={160}
          height={107}
          style={{
            position: 'absolute',
            left: '-33px',
            top: '-4px',
            width: '160px',
            height: '107px',
          }}
        />
      </div>
    ),
    { ...size }
  );
}
