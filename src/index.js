export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(
      "https://assets.local/index.html"
    );

    return new Response(
      "STATUS: " + response.status +
      "\nTYPE: " + response.headers.get("content-type"),
      { headers: { "Content-Type": "text/plain" } }
    );
  }
};