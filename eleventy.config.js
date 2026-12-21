import { feedPlugin } from "@11ty/eleventy-plugin-rss";

// The platforms a post can name in its front matter, and their page titles.
const PLATFORMS = {
  "3ds": "Nintendo 3DS",
  "linux-handhelds": "Linux handhelds",
  "mac": "Mac",
  "emulation": "Emulation",
};

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default function (config) {
  for (const dir of ["css", "js", "img", "fonts"]) config.addPassthroughCopy(`src/${dir}`);

  config.addGlobalData("platforms", PLATFORMS);
  config.addFilter("platformName", (key) => PLATFORMS[key] ?? key);
  config.addFilter("onPlatform", (posts, key) => posts.filter((p) => p.data.platform === key));
  config.addFilter("isoDate", (d) => d.toISOString().slice(0, 10));
  config.addFilter("longDate", (d) =>
    d.toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" }));
  config.addFilter("shortDate", (d) =>
    d.toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric" }));

  config.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date || a.data.title.localeCompare(b.data.title)));

  // {% shot "file.png", "alt text", "caption" %}
  config.addShortcode("shot", (file, alt, caption) =>
    `<figure><img src="/img/${file}" alt="${escape(alt)}" loading="lazy"><figcaption>${caption}</figcaption></figure>`);

  // {% shots "caption", "a.png", "alt text", "b.png", "alt text", ... %} shows two or three pictures as one group.
  config.addShortcode("shots", (caption, ...files) => {
    let images = "";
    for (let i = 0; i < files.length; i += 2) {
      images += `<img src="/img/${files[i]}" alt="${escape(files[i + 1])}" width="400" height="240" loading="lazy">`;
    }
    return `<figure class="shots"><div>${images}</div><figcaption>${caption}</figcaption></figure>`;
  });

  // {% stereo "name", "alt text", "caption" %} shows img/name-l.png and img/name-r.png, the two eyes of one frame.
  config.addShortcode("stereo", (name, alt, caption) =>
    `<figure class="stereo"><div class="eyes"><img src="/img/${name}-l.png" alt="${escape(alt)}" width="400" height="240">` +
    `<img class="right" src="/img/${name}-r.png" alt="" width="400" height="240"></div>` +
    `<figcaption><button type="button" hidden>Show depth</button><span>${caption}</span></figcaption></figure>`);

  config.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "posts", limit: 0 },
    metadata: {
      language: "en",
      title: "Kevin Clough",
      subtitle: "Ports, patches and stereo 3D for old games",
      base: "https://kclough.github.io/",
      author: { name: "Kevin Clough" },
    },
  });

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
