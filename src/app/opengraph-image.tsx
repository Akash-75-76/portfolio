import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getSite } from '@/lib/content';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Name and headline in a code editor window';

export default async function Image() {
  const { profile } = await getSite();
  const font = await readFile(join(process.cwd(), 'src/fonts/red-hat-display-800.woff'));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#1D1A3D', color: '#fff', fontFamily: 'Red Hat', padding: '56px 72px 0' }}>
        <div style={{ display: 'flex', gap: 14 }}>{['#FF6B6B', '#FFC93C', '#3DDC97'].map((c) => <div key={c} style={{ width: 26, height: 26, borderRadius: 13, background: c }} />)}</div>
        <div style={{ display: 'flex', fontSize: 40, color: '#FF7AC6', marginTop: 44 }}>{profile.name}</div>
        <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.06, letterSpacing: -2, marginTop: 16, maxWidth: 1040, flex: 1 }}>{profile.headline}</div>
        <div style={{ display: 'flex', background: '#FF7AC6', color: '#15122E', fontSize: 34, padding: '20px 72px', margin: '0 -72px' }}>{profile.roleLine}</div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Red Hat', data: font, weight: 800 }] },
  );
}
