export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    url.pathname = "/index.html";

    const response = await env.ASSETS.fetch(new Request(url, request));
    const headers = new Headers(response.headers);

    headers.set("Content-Type", "text/html; charset=utf-8");
    headers.delete("Content-Disposition");

    return new Response(response.body, {
      status: response.status,
      headers
    });
  }
};