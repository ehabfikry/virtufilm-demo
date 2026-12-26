const SUBDOMAIN_ROUTES = {
  "apps.virtufilm.app": {
    "/": "/apps.html",
    "/privacy": "/privacy.html",
    "/privacy.html": "/privacy.html",
    "/terms": "/terms.html",
    "/terms.html": "/terms.html",
  },
  "virtusound.virtufilm.app": {
    "/": "/virtusound.html",
    "/privacy": "/virtusound-privacy.html",
    "/privacy.html": "/virtusound-privacy.html",
    "/terms": "/virtusound-terms.html",
    "/terms.html": "/virtusound-terms.html",
    "/notices": "/virtusound-notices.html",
    "/notices.html": "/virtusound-notices.html",
  },
  "almazvault.virtufilm.app": {
    "/": "/almazvault.html",
    "/privacy": "/almazvault-privacy.html",
    "/privacy.html": "/almazvault-privacy.html",
    "/terms": "/almazvault-terms.html",
    "/terms.html": "/almazvault-terms.html",
  },
  "virtudirector.virtufilm.app": {
    "/": "/virtudirector.html",
    "/privacy": "/virtudirector-privacy.html",
    "/privacy.html": "/virtudirector-privacy.html",
    "/terms": "/virtudirector-terms.html",
    "/terms.html": "/virtudirector-terms.html",
    "/notices": "/virtudirector-notices.html",
    "/notices.html": "/virtudirector-notices.html",
  },
  "post.virtufilm.app": {
    "/": "/post.html",
    "/privacy": "/post-privacy.html",
    "/privacy.html": "/post-privacy.html",
    "/terms": "/post-terms.html",
    "/terms.html": "/post-terms.html",
    "/notices": "/post-notices.html",
    "/notices.html": "/post-notices.html",
  },
  "virtupixel.virtufilm.app": {
    "/": "/virtupixel.html",
    "/privacy": "/virtupixel-privacy.html",
    "/privacy.html": "/virtupixel-privacy.html",
    "/terms": "/virtupixel-terms.html",
    "/terms.html": "/virtupixel-terms.html",
    "/notices": "/virtupixel-notices.html",
    "/notices.html": "/virtupixel-notices.html",
  },
  "virtusync.virtufilm.app": {
    "/": "/virtusync.html",
    "/privacy": "/virtusync-privacy.html",
    "/privacy.html": "/virtusync-privacy.html",
    "/terms": "/virtusync-terms.html",
    "/terms.html": "/virtusync-terms.html",
    "/notices": "/virtusync-notices.html",
    "/notices.html": "/virtusync-notices.html",
  },
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    const p = url.pathname.replace(/\/+$/, "") || "/";
    const routes = SUBDOMAIN_ROUTES[host];
    const targetPath = (routes && routes[p]) ? routes[p] : url.pathname;
    const upstream = "https://virtufilm.app" + targetPath + url.search;
    const resp = await fetch(upstream, {
      method: request.method,
      headers: { "User-Agent": "VirtuFilm-Edge-Router/1.2" },
    });
    const headers = new Headers(resp.headers);
    headers.delete("content-security-policy");
    return new Response(resp.body, { status: resp.status, headers });
  }
};
