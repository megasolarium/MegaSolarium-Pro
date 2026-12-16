export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    url.pathname = "/";

    const response = await env.ASSETS.fetch(
      new Request(url, request)
    );

    const content = await response.clone().text();

    return new Response(
      "STATUS: " + response.status +
      "\nTYPE: " + response.headers.get("content-type") +
      "\nLENGTH: " + content.length +
      "\nCONTENT:\n" + content.slice(0, 300),
      {
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        }
      }
    );
  }
};