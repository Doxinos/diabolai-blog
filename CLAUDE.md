# Diabol AI Blog - Claude Code Context

## Project Overview

This is the old **Diabol AI blog**, a Next.js 16 + Sanity v5 JAMStack site, kept online as an archive. Where new pieces go: see Company facts below.

- **Live site**: https://blog.diabolai.com
- **Sanity Studio**: https://blog.diabolai.com/studio
- **n8n instance**: https://diabol.app.n8n.cloud

### Tech Stack
- **Frontend**: Next.js 16, React 19, Tailwind CSS
- **CMS**: Sanity v5.5.0 (headless)
- **Automation**: n8n workflows
- **Content DB**: Airtable (Content Ideas table)
- **Deployment**: Vercel

---

## Company facts: open the owner first (2026-12-14)

This repo does not describe the company. The documents that do live in the vault, one per subject, and `~/brain/system/which-document.md` names the right one. They win over anything written here or in the style guides in this folder. This repo is public: never copy their content into it.

---

## Video

There is no video work in this repo. The plan of January 2026 to turn posts into avatar videos is retired; git history has it (`CLAUDE.md` at `383a902`). How video is made now is described in the vault. The post schema still renders embedded videos (see Content Rendering).

---

## Content Pipeline (as built; switched off 18 Nov 2026)

State and ids today: `~/brain/ops/n8n-automations.md`.

```
Airtable (Draft) → "Generate Draft" button → n8n AI Content Generator → Airtable (Ready To Publish)
                                                    ↓
                          "Publish" button → n8n Publisher → Sanity CMS → Live blog
```

### Key n8n Workflows
| Workflow | ID | Purpose |
|----------|-----|---------|
| AI Content Generator | `CgZ3SQhfKCEEtvDI` | Generates full articles from ideas |
| Airtable Button Publisher | `0RJIeqLRSG9JvzQy` | Publishes to Sanity with auto image |
| Bi-Weekly Generator | `bzoowtpz5Xe5y7P1` | Auto-selects and generates posts |

### API Endpoints
- `POST /api/publish` - Publishes posts to Sanity (accepts keywords)
- `GET /api/next-image` - Returns next available stock hero image
- `GET /api/posts-for-linking` - Returns existing posts for internal linking
- `POST /api/revalidate` - ISR cache revalidation webhook

---

## Key Files Reference

### Schemas
- [lib/sanity/schemas/post.js](lib/sanity/schemas/post.js) - Post document schema
- [lib/sanity/schemas/blockContent.js](lib/sanity/schemas/blockContent.js) - Rich text schema
- [lib/sanity/schemas/author.js](lib/sanity/schemas/author.js) - Author schema

### Content Rendering
- [lib/sanity/plugins/portabletext.js](lib/sanity/plugins/portabletext.js) - Rich text renderer (handles video embeds)
- [lib/sanity/groq.js](lib/sanity/groq.js) - GROQ queries for fetching content

### APIs
- [app/api/publish/route.ts](app/api/publish/route.ts) - Publish endpoint (accepts keywords)
- [app/api/next-image/route.ts](app/api/next-image/route.ts) - Auto image assignment
- [app/api/posts-for-linking/route.ts](app/api/posts-for-linking/route.ts) - Posts for internal linking

### SEO
- [lib/ai/seoStructure.ts](lib/ai/seoStructure.ts) - AI content structuring with keywords
- [app/(website)/post/sidebar/[slug]/page.js](app/(website)/post/sidebar/[slug]/page.js) - Full metadata + JSON-LD

### Style Guides (copies from when the blog was built; the vault wins)
Read the vault's voice and writing files before writing anything new.
- [BRAND_VOICE.md](BRAND_VOICE.md) - Diabol AI voice profile
- [HUMAN_WRITING.md](HUMAN_WRITING.md) - Anti-AI writing patterns
- [CONTENT_STYLE_GUIDE.md](CONTENT_STYLE_GUIDE.md) - Blog post structure
- [BLOG_PIPELINE.md](BLOG_PIPELINE.md) - Full pipeline documentation

---

## Post Schema Quick Reference

```javascript
Post {
  title,           // H1 headline
  slug,            // Auto-generated URL slug
  excerpt,         // 200 char summary for feeds
  directAnswer,    // 1-2 sentence answer (SEO/AI visibility)
  tldr[],          // Bullet point takeaways
  author,          // Reference to author doc
  mainImage,       // Hero image with alt text
  categories[],    // Category references
  keywords[],      // SEO keywords for meta tags (max 10)
  publishedAt,     // Original publish date
  updatedAt,       // Freshness signal
  body,            // blockContent (rich text)
  cta,             // Call-to-action {text, url}
  featured         // Boolean flag
}
```

---

## Airtable Structure

**Base ID**: `appnsjbSYxfSW0Lpw`
**Table**: `Content Ideas`

Key fields: Title, Description, Status (Draft/Ready To Publish/Done), Hook, Storyline, Author, Category, Generated Title/Body/TL;DR/Direct Answer/Keywords, Published URL

---

## Voice

Owned by the brand documents in the vault (see Company facts). The old summary that stood here is in git history.

---

## Project-Specific Config

| Item | Value |
|------|-------|
| **Sanity Project ID** | `wfhx1x7v` |
| **Sanity Dataset** | `production` |
| **Airtable Base ID** | `appnsjbSYxfSW0Lpw` |
| **Airtable Table** | `Content Ideas` |

---

## brain/ Knowledge OS Sync

Project docs for this blog live in `~/brain/projects/blog-system/README.md`.
Operational docs: `~/brain/ops/automations/`

**When to update brain/:**
- Pipeline changes (new n8n workflows, API changes) → update `~/brain/ops/automations/`
- Architectural decisions → update `~/brain/projects/blog-system/README.md`
- Infrastructure changes (new MCP, new integration) → flag for orchestrator update
- Completed milestones → add to build log in project README

**brain/ is the knowledge layer. This repo is the code layer.**

## Orchestrator Reference

**For cross-project decisions, workflow optimization, or tool selection:**
→ Read `~/.claude/CLAUDE.md` (Global Orchestrator)

The orchestrator knows:
- All available MCPs and when to use them
- When to use CLI vs MCP vs Cowork
- How projects connect (this blog ↔ Airtable ↔ n8n)
- Skill loading patterns for content tasks

**Ask the orchestrator when:**
- Unsure which tool is best for a task
- Need to coordinate across projects
- Want to optimize a workflow

---

## Common Tasks

### Add a new stock hero image
1. Add file to `public/blog-images/`
2. Add filename to `ALL_STOCK_IMAGES` array in `app/api/next-image/route.ts`

### Add a new author
1. Create in Sanity Studio
2. Add slug mapping in n8n "Prepare Content" code node (e.g., `pete` → `peter-ferm`)

### Debug publishing issues
1. Check Sanity Studio for the post
2. Verify n8n workflow execution logs
3. Check Vercel deployment logs

---

## Blog Post Layouts

The blog has **3 post layout options**. We use the **sidebar layout** as the primary layout.

| Layout | URL Pattern | Description | Status |
|--------|-------------|-------------|--------|
| **Sidebar** | `/post/sidebar/[slug]` | Three-column: TOC left, article center, CTAs right | **Active - primary layout** |
| Lifestyle | `/post/lifestyle/[slug]` | Full-width hero, single column | Not used |
| Minimal | `/post/minimal/[slug]` | No hero, single column, clean | Not used |

### Sidebar Layout Features
- **Table of Contents** (left): Auto-generated from H2/H3 headings, sticky scroll, highlights active section
- **Article content** (center): Main post body with TL;DR, direct answer, author card
- **Right sidebar**: Search, related posts, categories, and **CTAs**

---

## Sidebar CTAs

Two types of CTAs appear in the right sidebar on all sidebar-layout posts:

### 1. Service CTA (Category-based)
Stored as documents in Sanity (`serviceCta` type). Shows based on post categories.

**Schema location**: [lib/sanity/schemas/serviceCta.js](lib/sanity/schemas/serviceCta.js)

Fields:
- `title` - Internal name
- `headline` - Attention-grabbing headline
- `body` - Supporting text
- `buttonText` / `buttonUrl` - CTA button
- `image` - Optional image displayed at top of card
- `categories[]` - Which categories trigger this CTA
- `isDefault` - Fallback if no category matches

**Example**: AI Voice CTA shows on posts in ai-voice, voice-ai categories.

### 2. Generic CTA (Always shown)
Stored in Site Settings (`settings` document). Shows on all posts below the Service CTA.

**Fields in settings schema**:
- `genericCtaHeadline`
- `genericCtaBody`
- `genericCtaButtonText`
- `genericCtaButtonUrl`
- `genericCtaImage`

### CTA Components
- [components/sidebarCta.js](components/sidebarCta.js) - Reusable CTA card component
- [components/sidebar.js](components/sidebar.js) - Sidebar container that renders CTAs
- [components/tableOfContents.js](components/tableOfContents.js) - TOC component

### GROQ Queries
```javascript
// Service CTA - matches by category or falls back to default
servicectaquery // in lib/sanity/groq.js

// Generic CTA - from site settings
genericctaquery // in lib/sanity/groq.js
```

---

## SEO Features

### Keywords Pipeline
- AI Content Generator creates 5-8 SEO keywords per post
- Keywords saved to Airtable `Generated Keywords` field (comma-separated)
- Publisher workflow passes keywords to `/api/publish`
- Keywords stored in Sanity and rendered in `<meta name="keywords">` tag

### Internal Linking
- `/api/posts-for-linking` returns existing posts with title, URL, description
- AI Content Generator includes 2-4 internal links in body content
- Links use correct `/post/sidebar/{slug}` URL format

### Per-Post Metadata (Sidebar Layout)
- Full OpenGraph tags (title, description, image, article type)
- Twitter card metadata (summary_large_image)
- JSON-LD structured data (Article schema with author, publisher, dates)
- Per-post keywords in meta tags

---

## Notes

- Stock images: 22 pre-generated Midjourney images in `public/blog-images/`
- Video embeds already supported via `get-video-id` library (YouTube, Vimeo)
- Posts support tables, code blocks, and iframe embeds in body content
