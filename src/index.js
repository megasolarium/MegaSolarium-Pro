export default {
  async fetch(request, env) {
    return new Response(
      "MEGA SOLARIUM PRO - TEST",
      {
        headers: {
          "Content-Type": "text/plain"
        }
      }
    );
  }
};