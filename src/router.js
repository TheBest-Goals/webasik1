import {
  createMovie,
  deleteMovie,
  getInfo,
  getMovieById,
  listMovies,
  patchMovie,
  replaceMovie,
} from "./handlers.js";
import { parseUrl, sendJson } from "./utils.js";

function methodNotAllowed(res, allowed) {
  return sendJson(
    res,
    405,
    { error: { status: 405, message: "Method Not Allowed" } },
    { Allow: allowed.join(", ") }
  );
}

export async function route(req, res) {
  const parsed = parseUrl(req);
  const pathname = parsed.pathname.replace(/\/+$/, "") || "/";
  const method = req.method || "GET";

  if (pathname === "/") {
    if (method === "GET") return getInfo(req, res, parsed);
    return methodNotAllowed(res, ["GET"]);
  }

  if (pathname === "/api/movies") {
    if (method === "GET") return listMovies(req, res, parsed);
    if (method === "POST") return createMovie(req, res, parsed);
    return methodNotAllowed(res, ["GET", "POST"]);
  }

  const match = pathname.match(/^\/api\/movies\/([^/]+)$/);
  if (match) {
    const id = decodeURIComponent(match[1]);
    if (method === "GET") return getMovieById(req, res, { id, ...parsed });
    if (method === "PUT") return replaceMovie(req, res, { id, ...parsed });
    if (method === "PATCH") return patchMovie(req, res, { id, ...parsed });
    if (method === "DELETE") return deleteMovie(req, res, { id, ...parsed });
    return methodNotAllowed(res, ["GET", "PUT", "PATCH", "DELETE"]);
  }

  return sendJson(res, 404, { error: { status: 404, message: "Not Found" } });
}