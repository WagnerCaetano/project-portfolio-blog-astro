# Portfolio & Blog Website

A fast, SEO-optimized portfolio and blog website built with Astro and Tailwind CSS, designed for senior software engineers to showcase their background and share technical knowledge.

## Features

- **About Sections**: Introduction, Skills, Work Experience, Education/Certifications, Contact
- **Projects Page**: Public GitHub repositories, grouped by `project-` and `study-` prefix, refreshed daily
- **Blog System**: Markdown-based blog posts with syntax highlighting
- **Fast & SEO-Optimized**: Static site generation with meta tags, Open Graph, and structured data
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **GitHub Pages Ready**: Automated deployment via GitHub Actions
- **Type-Safe Content**: Astro Content Collections with schema validation
- **No Backend Required**: All content managed through Markdown files

## Tech Stack

- **Framework**: [Astro 7.x](https://astro.build/)
- **Styling**: [Tailwind CSS 4.x](https://tailwindcss.com/) via `@tailwindcss/vite`
- **Content**: Markdown with GitHub Flavored Markdown
- **Deployment**: GitHub Pages
- **Code Highlighting**: Shiki (built into Astro)

## Getting Started

### Prerequisites

- Node.js 22.23.4 or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/WagnerCaetano/project-portfolio-blog-astro.git
cd project-portfolio-blog-astro

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:4321`

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run Astro CLI
npm run astro
```

## Project Structure

```
portfolio-blog-astro/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── public/                     # Static assets
├── src/
│   ├── components/              # Reusable components
│   │   ├── SEO.astro
│   │   ├── Navigation.astro
│   │   ├── Footer.astro
│   │   └── BlogCard.astro
│   ├── layouts/                # Page layouts
│   │   ├── Layout.astro
│   │   └── BlogLayout.astro
│   ├── pages/                  # Route pages
│   │   ├── index.astro         # About home
│   │   └── blog/
│   │       ├── index.astro     # Blog listing
│   │       └── [slug].astro    # Individual post
│   ├── content/
│   │   └── blog/               # Markdown blog posts
│   ├── content.config.ts       # Content collection loader and schema
│   └── styles/
│       └── global.css          # Tailwind theme and global styles
├── agents.md                   # AI agent context
├── astro.config.mjs            # Astro configuration
├── package.json
└── README.md
```

## Customization

### Personal Information

Update the following files with your information:

1. **SEO & Site Info** (`src/config/site.ts`)
   - Update name, title, description, and social links

2. **Navigation** (`src/components/Navigation.astro`)
   - Update logo/name in the navigation

3. **Footer** (`src/components/Footer.astro`)
   - Update name, bio, and social links

4. **About Content** (`src/pages/index.astro`)
   - Update all placeholder data with your information:
     - Hero section (name, title, introduction)
     - Introduction section
     - Skills (languages, frameworks, databases, tools)
     - Work Experience
     - Education & Certifications
     - Contact information

### Blog Posts

Create new blog posts in `src/content/blog/`:

```markdown
---
title: 'Your Post Title'
description: 'A brief description of your post'
date: 2024-01-15
tags: ['tag1', 'tag2']
repo: 'study-java-bff-jvm-tuning'  # Optional, a public repository name
coverImage: '/images/cover.jpg'  # Optional
published: true
---

Your blog content in Markdown...

## Code blocks work too!

```javascript
console.log('Hello, World!');
```
```

**Drafts:** posts with `published: false` appear in `npm run dev` (marked "Draft") and never in a build.
Files named `src/content/blog/local-*` are also ignored by Git, for drafts that should stay on one computer.

**Diagrams:** a code block with the language `mermaid` is drawn as a diagram in the browser. The Mermaid
library is downloaded only by posts that contain one.

**Images:** put them next to the post and link them with a relative path (`./my-image.png`).

### Projects Page

`/projects/` lists public repositories from the GitHub API at build time (`src/lib/github.ts`). It never
requests private ones. The deploy workflow also runs daily, so new repositories appear without a push.

- `src/config/projects.ts` holds the account name, sections, hidden repositories and text overrides
- Set `repo` in a post's frontmatter to link both ways; posts and repositories without a match are fine
- Forks are listed only when they follow the `project-` / `study-` naming

### Styling

- **Tailwind Theme**: Edit the `@theme` block in `src/styles/global.css` to customize colors, fonts, and breakpoints
- **Custom CSS**: Add custom styles in `src/styles/global.css`
- **Component Styles**: Use Tailwind utility classes directly in components

### SEO

- Update the `site` URL in `astro.config.mjs` to match your repository
- Customize meta descriptions in each page
- Add structured data as needed in `src/components/SEO.astro`
- Build internal links with `withBase()` from `src/config/site.ts`, so they carry the base path and trailing slash

### Google Search Console

1. Add a **URL prefix** property for `https://wagnercaetano.github.io/project-portfolio-blog-astro/`
2. Choose the **HTML tag** method, copy its `content` value into `googleSiteVerification` in `src/config/site.ts`, push, then click Verify
3. Submit `sitemap-index.xml` under Sitemaps

Submitting the sitemap matters here: crawlers only read `robots.txt` at the root of a host, so the
`robots.txt` of a GitHub Pages *project* site is ignored. It only takes effect on a custom domain.

## Deployment

### GitHub Pages

1. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Set Source to "GitHub Actions"

2. **Update Site URL**:
   - Edit `astro.config.mjs`
   - Update `site` (origin only) and `base` (repository name):
     ```js
     site: 'https://yourusername.github.io',
     base: '/your-repository',
     ```

3. **Deploy**:
   - Push to main branch
   - GitHub Actions will automatically build and deploy

### Custom Domain (Optional)

1. Add a `CNAME` file in `public/` directory with your domain:
   ```
   yourdomain.com
   ```

2. Configure DNS settings with your domain provider

3. Update `site` URL in `astro.config.mjs`

## Blog Features

### Supported Content

- **Markdown**: Standard Markdown syntax
- **GitHub Flavored Markdown**: Tables, task lists, strikethrough
- **Code Blocks**: Syntax highlighting for multiple languages
- **Diagrams**: Mermaid code blocks
- **Images**: Include images in your posts
- **Links**: Internal and external links
- **GitHub Repo Links**: Optional link to related repository
- **Tags**: Categorize your posts

### Frontmatter Fields

| Field | Type | Required | Description |
|-------|------|-----------|-------------|
| `title` | string | Yes | Post title |
| `description` | string | Yes | Post description for SEO |
| `date` | Date | Yes | Publication date |
| `updatedDate` | Date | No | Last meaningful update (feeds `dateModified` and sitemap `lastmod`) |
| `tags` | string[] | No | Post tags |
| `repo` | string | No | Name of a public repository to link with the post |
| `coverImage` | string | No | Cover image path |
| `published` | boolean | No | Whether to publish (default: true) |

## SEO Optimization

The site includes comprehensive SEO features:

- **Meta Tags**: Title, description, viewport
- **Open Graph**: Social media sharing (Facebook, LinkedIn)
- **Twitter Cards**: Twitter sharing
- **Structured Data**: JSON-LD for Person, WebSite, ProfilePage, BlogPosting and BreadcrumbList
- **Sitemap & RSS**: `sitemap-index.xml` with post `lastmod`, and `rss.xml`
- **Canonical URLs**: Prevent duplicate content issues
- **Semantic HTML**: Proper heading hierarchy and structure

## Performance

- **Static Generation**: Pre-rendered HTML for fast page loads
- **Minimal JavaScript**: Only loads JavaScript when needed
- **Image Optimization**: Ready for Astro's Image component
- **Code Splitting**: Automatic code splitting for optimal loading
- **CSS Optimization**: Purged CSS with Tailwind

## Accessibility

- **Semantic HTML**: Proper use of HTML5 elements
- **ARIA Labels**: Labels for interactive elements
- **Keyboard Navigation**: Full keyboard support
- **Color Contrast**: WCAG AA compliant colors
- **Responsive Design**: Works on all screen sizes

## Future Enhancements

Potential features to add:

- [ ] Dark mode toggle
- [ ] Search functionality
- [ ] Related posts section
- [ ] Reading time estimation
- [ ] Table of contents for blog posts
- [ ] Image optimization with Astro Image component
- [ ] Analytics integration

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:

- Open an issue on GitHub
- Check the [Astro documentation](https://docs.astro.build)
- Review the [agents.md](agents.md) file for AI agent context

## Credits

Built with:
- [Astro](https://astro.build/) - The web framework for content-driven websites
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Shiki](https://shiki.style/) - A beautiful syntax highlighter

---

**Happy coding! 🚀**
