export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    url.pathname = "/index.html";

    const r = await env.ASSETS.fetch(new Request(url));

    const t = await r.clone().text();

    return new Response(
      "STATUS: " + r.status +
      "\nTYPE: " + r.headers.get("content-type") +
      "\nLENGTH: " + t.length +
      "\nCONTENT: " + t.slice(0, 200),
      { headers: { "Content-Type": "text/plain" } }
    );
  }
};