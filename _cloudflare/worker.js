// Runs only for addresses that aren't a file: folders ("/", "/comps/x/"), addresses without .html, and pages that don't exist.
// Gives the same answers as GitHub Pages did.
export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    const file = p => env.ASSETS.fetch(new Request(new URL(p, url), request));
    const found = r => r.status === 200 || r.status === 304;
    if (path.endsWith('/')) {
      const r = await file(path + 'index.html');
      if (found(r)) return r;
    } else {
      const page = await file(path + '.html');
      if (found(page)) return page;
      if (found(await env.ASSETS.fetch(new URL(path + '/index.html', url)))) {
        url.pathname = path + '/';
        return Response.redirect(url.href, 301);
      }
    }
    return new Response('Page not found. Go to https://bambootft.com', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
};
