import http from "node:http";
import { route } from "./router.js";
import { sendJson } from "./utils.js";

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer((req, res) => {
  const start = process.hrtime.bigint();

  res.on("finish", () => {
    const durationMs = (Number(process.hrtime.bigint() - start) / 1e6).toFixed(1);
    const ts = new Date().toISOString();
    console.log(`[${ts}] ${req.method} ${req.url} ${res.statusCode} ${durationMs}ms`);
  });

  route(req, res).catch((err) => {
    console.error("Unhandled error:", err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: { status: 500, message: "Internal Server Error" } });
    } else if (!res.writableEnded) {
      res.end();
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});