import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getSite } from '@/lib/content';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Station board with the name and headline';

export default async function Image() {
  const { profile } = await getSite();
  const font = await readFile(join(process.cwd(), 'src/fonts/anek-latin-800.ttf'));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#07424D', color: '#fff', fontFamily: 'Anek' }}>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '64px 72px 0', flex: 1 }}>
          <div style={{ display: 'flex', alignSelf: 'flex-start', background: '#FFC91F', color: '#0B1F24', border: '6px solid #0B1F24', padding: '14px 34px 8px', fontSize: 52 }}>{profile.name}</div>
          <div style={{ display: 'flex', fontSize: 78, lineHeight: 1.02, marginTop: 44, maxWidth: 1000 }}>{profile.headline}</div>
        </div>
        <div style={{ display: 'flex', background: '#FFC91F', color: '#0B1F24', fontSize: 34, padding: '20px 72px 14px' }}>{profile.boardLine}</div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Anek', data: font, weight: 800 }] },
  );
}
