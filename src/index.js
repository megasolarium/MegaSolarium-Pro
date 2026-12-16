export default {
  async fetch() {
    return new Response(
      "<h1>MEGA SOLARIUM PRO AKTIV</h1>",
      {
        headers: {
          "Content-Type": "text/html; charset=UTF-8"
        }
      }
    );
  }
};