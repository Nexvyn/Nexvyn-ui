import { COMPONENTS, getComponentHref } from '@/lib/components-registry'
import { SITE_URL } from '@/lib/seo'

export function GET() {
  const lines = [
    '# Nexvyn UI',
    '',
    '> A React component library focused on accessible, polished interactions and spring motion. Components are installable through the shadcn registry.',
    '',
    '## Documentation',
    '',
    `- [Components](${SITE_URL}/components): Browse the component catalog.`,
    `- [MCP](${SITE_URL}/mcp): Registry setup and AI coding workflows.`,
    `- [Design](${SITE_URL}/design): Design principles and tokens.`,
    `- [Illustration](${SITE_URL}/illustration): Visual assets and motion pieces.`,
    `- [Changelog](${SITE_URL}/changelog): Release history.`,
    '- [README and license](https://github.com/Nexvyn/Nexvyn-ui): Installation, source, and licensing terms.',
    '- [Creator portfolio](https://nexvyn.dev): Nexvyn, design engineer.',
    '',
    '## Components',
    '',
    ...COMPONENTS.map((item) => `- [${item.name}](${SITE_URL}${getComponentHref(item.id)}): ${(item.description ?? 'React component.').replace(/\s+/g, ' ').trim()}`),
    '',
    '## Registry',
    '',
    `- [Registry JSON](${SITE_URL}/r/registry.json): Machine-readable component index.`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
