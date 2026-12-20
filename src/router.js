import {
  createTask,
  deleteTask,
  getInfo,
  getTaskById,
  listTasks,
  patchTask,
  replaceTask,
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

  if (pathname === "/api/tasks") {
    if (method === "GET") return listTasks(req, res, parsed);
    if (method === "POST") return createTask(req, res, parsed);
    return methodNotAllowed(res, ["GET", "POST"]);
  }

  const match = pathname.match(/^\/api\/tasks\/([^/]+)$/);
  if (match) {
    const id = decodeURIComponent(match[1]);
    if (method === "GET") return getTaskById(req, res, { id, ...parsed });
    if (method === "PUT") return replaceTask(req, res, { id, ...parsed });
    if (method === "PATCH") return patchTask(req, res, { id, ...parsed });
    if (method === "DELETE") return deleteTask(req, res, { id, ...parsed });
    return methodNotAllowed(res, ["GET", "PUT", "PATCH", "DELETE"]);
  }

  return sendJson(res, 404, { error: { status: 404, message: "Not Found" } });
}