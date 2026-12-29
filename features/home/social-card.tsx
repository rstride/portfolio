import { readFile } from 'node:fs/promises';
import { ImageResponse } from 'next/og';
import { profile } from '@/lib/profile';
import { type Locale, siteUrl } from '@/lib/site-url';
import { homeContent } from './home-content';

export async function socialCard(locale: Locale) {
  const photo = await readFile('public/romain.png', 'base64');
  const blue = '#214ee4';

  return new ImageResponse(
    <div style={{
      width: '100%', height: '100%', display: 'flex', alignItems: 'center',
      padding: '0 80px', background: '#f9fafc', color: '#111827',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', width: 650 }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 24, color: '#38475b' }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: '#129960', marginRight: 16 }} />
          {homeContent[locale].status}
        </div>
        <div style={{ display: 'flex', fontSize: 86, letterSpacing: -5, marginTop: 16 }}>
          {profile.name}<span style={{ color: blue }}>.</span>
        </div>
        <div style={{ fontSize: 34, letterSpacing: -1, color: blue }}>{profile[locale].role}</div>
        <div style={{ fontSize: 26, marginTop: 56 }}>{new URL(siteUrl).hostname}</div>
      </div>
      <div style={{
        display: 'flex', width: 390, height: 390, alignItems: 'center', justifyContent: 'center',
        borderRadius: 195, border: '2px solid #98b3ff',
      }}>
        <div style={{ display: 'flex', padding: 14, borderRadius: 180, background: blue }}>
          {/* ImageResponse embeds the local PNG directly in the static card. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img width={332} height={332} style={{ borderRadius: 166 }} alt="" src={'data:image/png;base64,' + photo} />
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
