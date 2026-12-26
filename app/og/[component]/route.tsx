import { ImageResponse } from 'next/og'
import { COMPONENTS } from '@/lib/components-registry'

export function generateStaticParams() {
  return COMPONENTS.map(({ id }) => ({ component: id }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ component: string }> },
) {
  const { component } = await params
  const item = COMPONENTS.find(({ id }) => id === component)
  if (!item) return new Response('Not found', { status: 404 })

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#fafafa', color: '#18181b', display: 'flex', padding: 56 }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', border: '1px solid #dedee3', borderRadius: 24, padding: 52, background: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#71717a', fontSize: 24 }}>
            <span>NEXVYN / UI</span>
            <span>COMPONENT LIBRARY</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div style={{ display: 'flex', color: '#577b99', fontSize: 22, letterSpacing: 2 }}>REACT · TYPESCRIPT · TAILWIND CSS</div>
            <div style={{ display: 'flex', fontSize: 78, lineHeight: 1.03, letterSpacing: -3, fontWeight: 500 }}>{item.name}</div>
            <div style={{ display: 'flex', color: '#71717a', fontSize: 26 }}>Polished interactions. Ready to install.</div>
          </div>
          <div style={{ display: 'flex', borderTop: '1px solid #dedee3', paddingTop: 24, fontSize: 22, color: '#52525b', justifyContent: 'space-between' }}>
            <span>ui.nexvyn.dev</span>
            <span>/{item.id}</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' } },
  )
}
