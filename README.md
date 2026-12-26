<div align="center">
  <a href="https://ui.nexvyn.dev">
    <img src="public/opengraph-image.png" alt="Nexvyn UI" width="100%" />
  </a>
</div>

<p align="center">
  <strong>34 carefully crafted React components for design engineers.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-18181b?logo=nextdotjs&amp;logoColor=white&amp;style=flat-square" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-18181b?logo=typescript&amp;logoColor=7AA7C7&amp;style=flat-square" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-18181b?logo=tailwindcss&amp;logoColor=7AA7C7&amp;style=flat-square" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/shadcn-registry-18181b?style=flat-square" alt="shadcn registry" />
</p>

Nexvyn UI is a component registry for polished interfaces and expressive interactions. Built with React, TypeScript, Tailwind CSS, Motion, and Radix primitives, each implementation is available as source you can customize in your own codebase.

## Quick start

Install a component directly using the shadcn CLI:

```bash
pnpm dlx shadcn@latest add https://ui.nexvyn.dev/r/bounce-sidebar.json
```

Every component has a live preview, usage documentation, and installation instructions.

## Registry and MCP

To use the `@nexvyn` namespace, add this entry to the `registries` object in your project's `components.json`:

```json
{
  "registries": {
    "@nexvyn": "https://ui.nexvyn.dev/r/{name}.json"
  }
}
```

Install by name:

```bash
pnpm dlx shadcn@latest add @nexvyn/goo-dropdown
```

For AI-assisted installation, initialize the shadcn MCP server for your editor:

```bash
pnpm dlx shadcn@latest mcp init --client cursor
```

For Claude Code, VS Code, or OpenCode, use the corresponding client option. Then ask your assistant to add `@nexvyn/bounce-sidebar`.

## Development

```bash
git clone https://github.com/Nexvyn/Nexvyn-ui.git
cd Nexvyn-ui
pnpm install
pnpm dev
```

Component source lives in `components/ui`. Regenerate the registry after updating components or `registry.json`:

```bash
pnpm build:registry
pnpm build
```

## License

All installable components (`components/ui/**`) and everything else in this
repository, including what ships through the shadcn registry, are licensed under
[MIT with the Commons Clause](LICENSE):

- Use the components in personal and commercial products, including paid apps
  and client work.
- Keep the copyright and license notice in the source files you copy
  (attribution). No visible credit in your product is required.
- Do not sell the components themselves, for example as a UI kit, component
  library, template, or any product whose value comes mainly from them.

**Exception:** the wireframe/anatomy diagram source in `components/diagrams/**`
and its shared drawing primitives (`components/diagrams/lib/diagram-parts.tsx`,
`components/diagrams/lib/anatomy-parts.tsx`) are licensed separately under
CC BY-NC 4.0 see [`components/diagrams/LICENSE`](components/diagrams/LICENSE).
These files are documentation-site assets only; they are never included in
any component's registry files and are not shipped to consumers who install
a component via the CLI.

<p align="center">
  <img src="public/favicon.svg" alt="" width="28" />
  <br />
  <sub>Designed and developed by <a href="https://nexvyn.dev">Nexvyn</a> · <a href="https://x.com/nexvyn">X</a></sub>
</p>
