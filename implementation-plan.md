# MD Reader - Implementation Plan

## Architecture

Next.js 15 (App Router) + Tailwind CSS + TypeScript. Single-page app with one route that renders markdown content. Default content loaded from `public/default.md`, with drag-and-drop and file picker for loading other files.

```
md-reader/
  public/
    default.md              # Pre-loaded markdown content
  src/
    app/
      layout.tsx            # Root layout: font config, metadata, body wrapper
      page.tsx              # Main page: orchestrates toolbar + markdown viewer
      globals.css           # Tailwind directives + custom markdown prose styles
    components/
      Toolbar.tsx           # Fixed top bar: open button + filename
      MarkdownViewer.tsx    # Renders markdown via react-markdown
      DropZone.tsx          # Full-screen drag-and-drop overlay
  tailwind.config.ts        # Custom theme: VS Code dark colors, monospace font
  next.config.ts            # Next.js config (minimal)
  tsconfig.json
  package.json
  spec.md                   # Spec (not deployed)
  implementation-plan.md    # This plan (not deployed)
```

## Step-by-Step Implementation

### Step 1: Scaffold Next.js Project

- Run `npx create-next-app@latest` with TypeScript, Tailwind, App Router, no `src/` prompt (we'll use `src/`)
- Or manually init with `package.json` + install: `next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `@tailwindcss/typography`
- Install MD dependencies: `react-markdown`, `remark-gfm`
- Install font: use `next/font/google` for JetBrains Mono (no extra package needed)

### Step 2: Tailwind Configuration

Extend `tailwind.config.ts` with custom theme:
- Colors matching VS Code dark theme design tokens from spec
- Font family: JetBrains Mono via `next/font`
- Custom prose styles for the markdown content area via `@tailwindcss/typography` plugin, overriding default prose colors to match our dark theme

### Step 3: Root Layout (`layout.tsx`)

- Import JetBrains Mono from `next/font/google` with weights 400 and 700
- Apply font class to `<body>`
- Set `<html>` to dark mode
- Metadata: title "MD Reader", description, viewport

### Step 4: Global Styles (`globals.css`)

- Tailwind directives (`@tailwind base`, `@tailwind components`, `@tailwind utilities`)
- Custom `@layer` for markdown prose overrides:
  - h1-h6 colors (teal, blue, yellow, purple per spec)
  - `strong` in white
  - `em` in purple
  - Inline `code` with orange text on dark bg
  - `pre` blocks with darker bg + border
  - Blockquote with blue left border
  - Table styling with dark header
  - List marker colors
  - Link styling with hover underline

### Step 5: MarkdownViewer Component

- Client component (`'use client'`)
- Props: `content: string`
- Renders `<ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>`
- Wraps output in a styled container with the prose classes
- Tailwind classes for max-width, centering, padding

### Step 6: Toolbar Component

- Client component (`'use client'`)
- Props: `filename: string`, `onFileLoad: (content: string, name: string) => void`
- Fixed position top bar with dark bg, border-bottom
- "Open .md file" button triggers hidden `<input type="file">`
- Displays current filename
- File input accepts `.md, .markdown, .txt`
- On file select: reads via `FileReader`, calls `onFileLoad`

### Step 7: DropZone Component

- Client component (`'use client'`)
- Props: `onFileDrop: (content: string, name: string) => void`
- Listens to `dragover`, `dragleave`, `drop` events on the document
- Shows full-screen overlay with dashed border on drag
- On drop: reads file via `FileReader`, calls `onFileDrop`
- Hides overlay after drop or drag leave

### Step 8: Main Page (`page.tsx`)

- Client component (`'use client'`)
- State: `content` (string), `filename` (string)
- On mount (`useEffect`): fetch `/default.md`, set content + filename
- Renders `<Toolbar>`, `<MarkdownViewer>`, `<DropZone>`
- `onFileLoad` / `onFileDrop` callbacks update state and scroll to top

### Step 9: Copy Default Content

- Copy `Copy of Advanced Claude Code Patterns That Move the Needle.md` to `public/default.md`
- Already done in previous step

### Step 10: Local Testing

```bash
cd md-reader
npm run dev
# Visit http://localhost:3000
```

Verify:
- Default MD renders on load
- All markdown elements styled correctly (headers, bold, italic, lists, code, tables, blockquotes, links, images, hr)
- File picker works
- Drag-and-drop works
- Responsive on mobile, tablet, desktop viewports (use browser dev tools)

### Step 11: Create GitHub Repo, Deploy to Vercel

1. Initialize git repo and make initial commit:
```bash
cd md-reader
git init
git add .
git commit -m "Initial commit: MD Reader app"
```

2. Create GitHub repo via `gh` CLI:
```bash
gh repo create md-reader --public --source=. --push
```

3. Deploy to Vercel and connect to GitHub:
```bash
npx vercel --yes
npx vercel link
```

4. Connect GitHub integration on Vercel dashboard:
   - Go to https://vercel.com/dashboard
   - Select the project
   - Settings > Git > Connect Git Repository
   - Select the `md-reader` repo
   - Vercel auto-detects Next.js, sets build command to `next build`
   - Every push to `main` triggers automatic deployment
   - PRs get preview deployments automatically

## Risks and Mitigations

| Risk | Mitigation |
| ---- | ---------- |
| `react-markdown` bundle size | Tree-shaken by Next.js; minimal impact |
| Large MD files slow to render | `react-markdown` is efficient; not a concern for typical docs |
| Base64 embedded images in MD | `react-markdown` handles data URIs via `img` elements |
| Escaped markdown chars (`\!`, `\-`) | Standard escapes; `react-markdown` handles them |
| Tailwind prose overrides complex | Use `@layer` in globals.css for clean specificity |
| `next/font` fallback flash | `next/font` eliminates layout shift by default |

## Definition of Done

- [ ] `npm run dev` serves the app at localhost:3000
- [ ] Default MD loads and renders with full dark theme styling
- [ ] All markdown elements render correctly (headers, bold, italic, lists, code, tables, blockquotes, links, images, hr)
- [ ] File picker opens and loads `.md` files
- [ ] Drag-and-drop loads `.md` files
- [ ] Responsive layout works on mobile, tablet, and desktop viewports
- [ ] `npm run build` succeeds with no errors
- [ ] Deploys to Vercel with zero config
