# MD Reader - Specification

## Overview

A static web app for reading Markdown files with a dark, VS Code-style theme and monospace font rendering. Primary use case: comfortable reading on a tablet while on the go. Deployed to Vercel.

## Tech Stack

| Layer        | Technology                     | Notes                                      |
| ------------ | ------------------------------ | ------------------------------------------ |
| Framework    | Next.js 15 (App Router)        | React-based, SSR/SSG, Vercel's own framework |
| Styling      | Tailwind CSS 4                 | Utility-first CSS, dark theme via custom config |
| Language     | TypeScript                     | Type safety across components               |
| MD Parsing   | react-markdown + remark-gfm    | React-native markdown rendering with GFM tables/checkboxes |
| Font         | JetBrains Mono (next/font)     | Loaded via Next.js font optimization, no layout shift |
| Hosting      | Vercel                         | Zero-config deployment for Next.js          |

## Target Platforms (Priority Order)

1. **Tablet** (primary) - iPad / Android tablet in portrait and landscape
2. **Mobile** - phone screens
3. **Desktop** - standard browser windows

## Core Requirements

### Reading Experience

- Dark background matching VS Code dark theme (`#1e1e1e`)
- Monospace font (JetBrains Mono with fallbacks to Fira Code, Cascadia Code, Consolas)
- Bold text rendered in bright white for strong contrast against the dark background
- Large, comfortable font size optimized for tablet reading
- Generous line height (1.7-1.8) for easy scanning
- Content max-width capped so lines don't stretch too wide on desktop
- Smooth scrolling - the entire interaction is just scroll up/down

### Markdown Rendering

- Full CommonMark + GFM support via `react-markdown` + `remark-gfm`
- Headings (h1-h6) with distinct colors and sizes
- Bold and italic text with high visibility
- Bullet and numbered lists
- Code blocks with distinct background
- Inline code with distinct styling
- Blockquotes with left border accent
- Horizontal rules
- Tables (the source file contains a Quick Reference table)
- Links (styled but non-intrusive)
- Images (responsive, max-width 100%)
- Checkbox lists

### Bionic Reading

- **Always on** — no toggle, this is the default and only rendering mode
- **50% bold ratio** — the first half of each word (rounded up) is bolded
- **Bold + brighter** — bolded portion is `font-weight: 700` and brighter white (`#ffffff`) for maximum contrast against the normal text color (`#d4d4d4`)
- **Applies everywhere** — paragraphs, headings, list items, blockquotes, table cells
- **Skips code** — inline `code` and `pre` code blocks are never bionic-processed (code must be read character-by-character)
- Words of 1 character are not bolded (no visual benefit)

### File Loading

- **Default file**: Fetches `default.md` on page load (ships with the pre-loaded content)
- **File picker**: "Open .md file" button in a minimal toolbar
- **Drag-and-drop**: Drop any `.md` file onto the page to load it
- Accepted file types: `.md`, `.markdown`, `.txt`
- On new file load, scroll resets to top and filename updates in toolbar

### Toolbar

- Fixed at top of page
- Minimal: just an "Open" button and the current filename
- Semi-transparent or subtle background so it doesn't distract from reading
- Should not take up significant screen real estate on tablet

## Non-Requirements (Explicitly Out of Scope)

- Table of contents / sidebar navigation
- Search functionality
- Edit / write capability
- Syntax highlighting for code blocks (beyond basic styling)
- Multiple tabs / files open simultaneously
- Offline / PWA support
- Authentication
- Backend / database

## Deployment

- Next.js app on Vercel (zero-config deployment)
- Default MD content stored in `public/default.md`
- Deploy via `vercel` CLI or GitHub integration
- Vercel auto-detects Next.js and runs `next build`

## Design Tokens

| Token               | Value                          |
| -------------------- | ------------------------------ |
| Background           | `#1e1e1e`                      |
| Text                 | `#d4d4d4`                      |
| Bold text            | `#ffffff`                      |
| H1                   | `#4ec9b0` (teal)               |
| H2                   | `#569cd6` (blue)               |
| H3                   | `#dcdcaa` (yellow)             |
| H4                   | `#c586c0` (purple)             |
| Italic               | `#c586c0`                      |
| Links                | `#569cd6`                      |
| Inline code color    | `#ce9178` (orange)             |
| Code block bg        | `#2d2d2d`                      |
| Borders              | `#404040`                      |
| Toolbar bg           | `#252526`                      |
| Button bg            | `#0e639c`                      |
| Blockquote accent    | `#569cd6`                      |
| Blockquote text      | `#9cdcfe`                      |
| List marker          | `#569cd6`                      |
| Table header bg      | `#2d2d2d`                      |
| Table header text    | `#4ec9b0`                      |

## Responsive Breakpoints

| Breakpoint     | Font Size | Notes                              |
| -------------- | --------- | ---------------------------------- |
| Mobile (<768)  | 16px      | Tighter padding                    |
| Tablet (768-1024) | 18px  | Primary target, comfortable reading |
| Desktop (>1024) | 16px     | Max-width container for readability |
