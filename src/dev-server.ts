const port = Number(process.env.PORT || 4173);

const server = Bun.serve({
  port,
  hostname: "127.0.0.1",
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      const html = await Bun.file("index.html").text();
      return htmlResponse(html.replace("/src/main.ts", "/main.js"));
    }

    if (url.pathname === "/main.js") {
      const result = await Bun.build({
        entrypoints: ["src/main.ts"],
        target: "browser",
        minify: false,
      });

      if (!result.success) {
        const message = result.logs.map((log) => log.message).join("\n");
        return new Response(message, { status: 500 });
      }

      const output = result.outputs.find((artifact) => artifact.kind === "entry-point");

      if (!output) {
        return new Response("Build did not emit an entry point", { status: 500 });
      }

      return new Response(output, {
        headers: {
          "content-type": "text/javascript; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    }

    if (url.pathname === "/src/styles.css") {
      return new Response(Bun.file("src/styles.css"), {
        headers: {
          "content-type": "text/css; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    }

    if (url.pathname.startsWith("/public/")) {
      return new Response(Bun.file(`.${url.pathname}`));
    }

    return new Response("Not found", { status: 404 });
  },
});

console.log(`Browstar dev server: http://localhost:${server.port}`);

function htmlResponse(html: string): Response {
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
