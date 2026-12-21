#!/usr/bin/env node
/**
 * Step 14: Newsletter kit — Deterministic
 *
 * Builds workdir/newsletter-kit.json: the collateral a human copy-pastes into
 * the MailerLite WYSIWYG editor after the post is committed and pushed.
 * Content values are markdown with links flattened to `[text] -> URL` for
 * manual link re-creation in the editor; relative links are rewritten to
 * absolute https://daniel.scheufler.tech URLs.
 *
 * Usage: node 14-newsletter-kit.js [workdir]
 *
 *   [workdir]  directory containing post.json; default ./workdir
 *
 * Output file: <workdir>/newsletter-kit.json
 */

const fs = require("fs");
const path = require("path");

const SITE_URL = "https://daniel.scheufler.tech";

function flattenLinks(markdown) {
  // [text](/path/) → [text] -> absolute URL; images → [alt] -> absolute URL
  return markdown.replace(/!?\[([^\]]*)\]\(([^)]*)\)/g, (_, text, href) => {
    const abs = href.startsWith("/") ? SITE_URL + href : href;
    return `[${text}] -> ${abs}`;
  });
}

function generateNewsletterKit(workdir = "workdir") {
  workdir = path.resolve(workdir);

  const jsonPath = path.join(workdir, "post.json");
  if (!fs.existsSync(jsonPath)) throw new Error(`file not found: ${jsonPath}`);
  const doc = JSON.parse(fs.readFileSync(jsonPath, "utf8"));

  for (const f of ["title", "slug", "publish_date", "word_count", "reading_time_min", "image", "hemingway_content"]) {
    if (!(f in doc)) throw new Error(`missing required field: ${f} (run 07-validate-schema.js first)`);
  }

  // Reading stats — same rounding convention as 08-generate-post.js
  const roundedWords = Math.round(doc.word_count / 10) * 10;
  const roundedMinutes = Math.round(doc.reading_time_min * 2) / 2;
  const statsLine = `~${roundedWords} Words | ~${roundedMinutes}min Read`;

  const postUrl = `${SITE_URL}/blog/${doc.slug}/`;
  const postImage = `${SITE_URL}/${doc.image.replace(/^\//, "")}`;

  // Excerpt: explicit description, else first sentence of content
  let excerpt = doc.description;
  if (!excerpt) {
    const m = doc.hemingway_content.trim().match(/^(.+?[.!?])(\s|$)/s);
    excerpt = m ? m[1] : doc.hemingway_content.trim().split("\n")[0].slice(0, 160);
  }

  const paragraphs = doc.hemingway_content.trim().split(/\n\s*\n/);
  const firstParagraph = flattenLinks(paragraphs[0]);
  const restContent = flattenLinks(paragraphs.slice(1).join("\n\n"));

  const kit = {
    postDate: doc.publish_date,
    postTitle: doc.title,
    postUrl,
    postExcerpt: excerpt,
    postImage,
    postOpeningParagraph: `${statsLine} | [Share this Post?] -> ${postUrl}\n\n${firstParagraph}`,
    postContent: restContent,
  };

  const outPath = path.join(workdir, "newsletter-kit.json");
  fs.writeFileSync(outPath, JSON.stringify(kit, null, 2) + "\n");

  return { ok: true, output: outPath };
}

if (require.main === module) {
  try {
    console.log(JSON.stringify(generateNewsletterKit(process.argv[2])));
  } catch (e) {
    console.error(JSON.stringify({ ok: false, error: e.message }));
    process.exit(1);
  }
}

module.exports = { generateNewsletterKit };
