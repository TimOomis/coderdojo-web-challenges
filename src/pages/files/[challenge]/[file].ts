// Publishes the files that live in a challenge's folder, unchanged, at
// /files/<challenge>/<file>. Examples:
//   src/content/challenges/03-geheime-code/caesar.js -> /files/03-geheime-code/caesar.js
//   src/content/challenges/09-stijl/stijl.css        -> /files/09-stijl/stijl.css
//   src/content/challenges/10-post/bericht.json      -> /files/10-post/bericht.json
// Each file is copied exactly as written (not bundled or minified), so kids can read it.
// The Markdown files (nl.md, en.md) are not published here: they become the challenge pages.
import type { APIRoute, GetStaticPaths } from 'astro';

const types: Record<string, string> = {
  js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8',
  html: 'text/html; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  svg: 'image/svg+xml; charset=utf-8',
};

const files = import.meta.glob<string>('../../../content/challenges/*/*.{js,css,json,html,txt,svg}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const getStaticPaths = (() =>
  Object.entries(files).map(([path, content]) => {
    const [challenge, file] = path.split('/').slice(-2);
    const type = types[file.split('.').pop() ?? ''];
    return { params: { challenge, file }, props: { content, type } };
  })) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.content, {
    headers: { 'Content-Type': props.type },
  });
