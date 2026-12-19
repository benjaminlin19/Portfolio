/**
 * Loads projects from /content/projects/*.md
 *
 * Each Markdown file = one project. The top block (between the --- lines) is
 * "frontmatter": title, number, skills, etc. The rest is the write-up.
 *
 * Every "## Heading" in the write-up becomes its own section AND an entry in
 * the sticky section menu on the project page.
 *
 * All of this runs at BUILD time on the server, so visitors download plain
 * HTML (math included) instead of a Markdown/LaTeX engine. That's a big part
 * of why the site stays fast on phones.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

/** Adds the GitHub Pages sub-path to local image URLs (no-op on Vercel). */
export function withBasePath(src) {
  const base = process.env.BASE_PATH || "";
  if (!src || !src.startsWith("/")) return src;
  return base + src;
}

/** "Design Decisions" -> "design-decisions" */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Small custom step that tidies up the HTML:
 *  - an image alone in its paragraph becomes a <figure> with a caption (the alt text)
 *  - an image with an EMPTY link, like ![Schematic: power stage](), becomes a
 *    labelled placeholder box, so you can mark spots to fill in later
 *  - every image loads lazily (only when scrolled near) — keeps phones fast
 *  - tables get a horizontal-scroll wrapper so they don't break phone layouts
 *  - external links open in a new tab
 */
function rehypePortfolio() {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      // Tables -> scrollable wrapper
      if (node.tagName === "table" && parent && !node.properties?.["data-wrapped"]) {
        node.properties = { ...node.properties, "data-wrapped": true };
        parent.children[index] = {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrap"] },
          children: [node],
        };
        return;
      }

      // External links
      if (node.tagName === "a" && /^https?:\/\//.test(node.properties?.href || "")) {
        node.properties.target = "_blank";
        node.properties.rel = "noopener noreferrer";
      }

      // Paragraph that only contains one image -> figure
      if (node.tagName === "p" && parent) {
        const kids = node.children.filter(
          (c) => !(c.type === "text" && c.value.trim() === "")
        );
        if (kids.length === 1 && kids[0].tagName === "img") {
          const img = kids[0];
          const alt = img.properties?.alt || "";
          const src = img.properties?.src || "";
          const caption = alt
            ? [{ type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: alt }] }]
            : [];

          const media = src
            ? {
                ...img,
                properties: {
                  ...img.properties,
                  src: withBasePath(src),
                  loading: "lazy",
                  decoding: "async",
                },
              }
            : {
                type: "element",
                tagName: "div",
                properties: { className: ["img-placeholder"], role: "img", ariaLabel: alt || "Image placeholder" },
                children: [
                  { type: "element", tagName: "span", properties: {}, children: [{ type: "text", value: "IMAGE PENDING" }] },
                ],
              };

          parent.children[index] = {
            type: "element",
            tagName: "figure",
            properties: { className: src ? [] : ["is-placeholder"] },
            children: [media, ...caption],
          };
        }
      }

      // Any other inline image: lazy-load
      if (node.tagName === "img" && node.properties?.src) {
        node.properties.src = withBasePath(node.properties.src);
        node.properties.loading = "lazy";
        node.properties.decoding = "async";
      }
    });
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm) // tables, checklists, ~~strikethrough~~
  .use(remarkMath) // $inline$ and $$block$$ math
  .use(remarkRehype)
  .use(rehypeKatex, { throwOnError: false, strict: false })
  .use(rehypePortfolio)
  .use(rehypeStringify);

/**
 * Splits Markdown into sections at each "## Heading".
 * (Lines inside ``` code blocks are ignored so code can't break this.)
 */
function splitSections(markdown) {
  const sections = [];
  let current = { title: "Overview", lines: [] };
  let inCode = false;

  for (const line of markdown.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inCode = !inCode;
    const heading = !inCode && line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (heading) {
      if (current.lines.join("").trim()) sections.push(current);
      current = { title: heading[1], lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.join("").trim()) sections.push(current);

  const used = new Set();
  return sections.map((s) => {
    let id = slugify(s.title) || "section";
    while (used.has(id)) id += "-2";
    used.add(id);
    return { id, title: s.title, markdown: s.lines.join("\n") };
  });
}

function readProjectFiles() {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_")); // files starting with _ are ignored (templates)
}

function toMeta(file) {
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = data.slug || file.replace(/\.md$/, "").replace(/^\d+[-_]/, "");
  return {
    meta: {
      slug,
      title: data.title || slug,
      number: data.number ?? 0,
      summary: data.summary || "",
      skills: data.skills || [],
      categories: data.categories || [],
      cover: data.cover ? withBasePath(data.cover) : "",
      role: data.role || "",
      timeline: data.timeline || "",
      status: data.status || "",
      links: data.links || [],
      draft: Boolean(data.draft),
    },
    content,
  };
}

/** All projects (just the info needed for the grid), sorted by number. */
export function getAllProjects() {
  return readProjectFiles()
    .map((f) => toMeta(f).meta)
    .filter((p) => !p.draft)
    .sort((a, b) => a.number - b.number);
}

/** One project, with its sections rendered to HTML. */
export async function getProject(slug) {
  const file = readProjectFiles().find((f) => toMeta(f).meta.slug === slug);
  if (!file) return null;
  const { meta, content } = toMeta(file);
  const sections = await Promise.all(
    splitSections(content).map(async (s) => ({
      id: s.id,
      title: s.title,
      html: String(await processor.process(s.markdown)),
    }))
  );
  return { ...meta, sections };
}

/** Every category used by any project — powers the filter buttons. */
export function getAllCategories(projects) {
  const set = new Set();
  projects.forEach((p) => p.categories.forEach((c) => set.add(c)));
  return [...set].sort();
}
