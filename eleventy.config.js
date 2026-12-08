import markdownIt from "markdown-it";
import markdownItAttrs from "markdown-it-attrs";

// Adresse des images et documents. En production : dossier /u/ du site.
const MEDIAS = process.env.MEDIAS || "/u/";
const APERCU = process.env.APERCU === "1";

export default function (eleventyConfig) {
  const md = markdownIt({ html: true, breaks: true, linkify: true, typographer: false }).use(markdownItAttrs);
  eleventyConfig.setLibrary("md", md);

  eleventyConfig.addGlobalData("layout", "page.njk");
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/u": "u" });
  eleventyConfig.addPassthroughCopy("src/_redirects");

  // Les 7 courses, dans l'ordre du menu
  eleventyConfig.addCollection("courses", (api) =>
    api.getFilteredByGlob("src/courses/*.md").sort((a, b) => (a.data.ordre || 99) - (b.data.ordre || 99))
  );

  // Vidéo YouTube
  eleventyConfig.addShortcode("youtube", (id, titre = "Vidéo") =>
    APERCU
      ? `<a class="media-externe" href="https://www.youtube.com/watch?v=${id}"><span>▶</span>${titre} (YouTube)</a>`
      : `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${titre}" loading="lazy" allowfullscreen></iframe></div>`
  );
  // Carte Google My Maps
  eleventyConfig.addShortcode("carte", (url) =>
    APERCU
      ? `<a class="media-externe" href="${url.replace("/embed?", "/viewer?")}"><span>🗺</span>Ouvrir la carte interactive (Google Maps)</a>`
      : `<div class="carte"><iframe src="${url}" title="Carte interactive" loading="lazy"></iframe></div>`
  );

  // Découpe le contenu en sections (une par titre de niveau 2) pour la mise en page
  eleventyConfig.addFilter("sections", (html) => {
    if (!html) return html;
    const parts = html.split(/(?=<h2[ >])/);
    return parts
      .map((p, i) => {
        if (!p.trim()) return "";
        const images = p.startsWith("<h2") && !/class="(equipes|logos|galerie|boucliers|affiches|photos-edition)"/.test(p) && /<p>(\s*(<a [^>]*>)?\s*<img [^>]*>\s*(<\/a>)?\s*(<br>)?\s*)+<\/p>/.test(p);
        return p.startsWith("<h2") ? `<section class="bloc${images ? " avec-images" : ""}">${p}</section>` : `<div class="intro">${p}</div>`;
      })
      .join("\n");
  });

  // Chemin des médias : /u/... devient l'adresse configurée
  eleventyConfig.addTransform("medias", (content, outputPath) => {
    if (outputPath && outputPath.endsWith(".html") && MEDIAS !== "/u/") {
      return content.replace(/(["'(])\/u\//g, `$1${MEDIAS}`);
    }
    return content;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
