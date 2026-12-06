// Serves the static site the way GitHub Pages did:
// /page -> page.html, /dir/ -> dir/index.html, /dir -> 301 /dir/, missing -> 404.html (status 404).
// Also: www -> apex (301), /page/ -> /page when page.html exists (301), noindex on workers.dev.
const APEX = 'lfsadigital.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'www.' + APEX) {
      url.hostname = APEX;
      return Response.redirect(url.toString(), 301);
    }

    const res = await serve(request, env, url);
    if (url.hostname.endsWith('.workers.dev')) {
      const out = new Response(res.body, res);
      out.headers.set('X-Robots-Tag', 'noindex');
      return out;
    }
    return res;
  },
};

async function serve(request, env, url) {
  const path = decodeURIComponent(url.pathname);
  const tryPath = async (p) => {
    const u = new URL(url);
    u.pathname = p;
    const r = await env.ASSETS.fetch(new Request(u.toString(), request));
    return r.status === 404 ? null : r;
  };
  const redirect = (p) => {
    const u = new URL(url);
    u.pathname = p;
    return Response.redirect(u.toString(), 301);
  };

  if (path.endsWith('/')) {
    const idx = await tryPath(path + 'index.html');
    if (idx) return idx;
    const trimmed = path.replace(/\/+$/, '');
    if (trimmed && (await tryPath(trimmed + '.html'))) return redirect(trimmed);
  } else {
    const exact = await tryPath(path);
    if (exact) return exact;
    if (!/\.[a-z0-9]+$/i.test(path)) {
      const html = await tryPath(path + '.html');
      if (html) return html;
      if (await tryPath(path + '/index.html')) return redirect(path + '/');
    }
  }

  const notFound = await tryPath('/404.html');
  return new Response(notFound ? notFound.body : 'Not found', {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
