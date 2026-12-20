import crypto from "node:crypto";
import { readAll, writeAll } from "./storage.js";
import { parseJsonBody, sendJson, sendNoContent } from "./utils.js";
import { validateMovie } from "./validate.js";

const META = {
  fullName: "Yerassyl Sagimgaliyev",
  group: "SE-2533",
  variant: 2,
  resource: "movies",
  basePath: "/api/movies",
  filterBy: "genre",
  endpoints: [
    "GET /",
    "GET /api/movies",
    "GET /api/movies/:id",
    "POST /api/movies",
    "PUT /api/movies/:id",
    "PATCH /api/movies/:id",
    "DELETE /api/movies/:id",
  ],
};

export async function getInfo(_req, res) {
  sendJson(res, 200, META);
}

export async function listMovies(_req, res, { searchParams }) {
  const records = await readAll();
  const genreFilter = searchParams.get("genre");
  const filtered = genreFilter
    ? records.filter((r) => String(r.genre).toLowerCase() === genreFilter.toLowerCase())
    : records;
  sendJson(res, 200, { count: filtered.length, data: filtered });
}

export async function getMovieById(_req, res, { id }) {
  const records = await readAll();
  const item = records.find((r) => r.id === id);
  if (!item) return sendJson(res, 404, { error: { status: 404, message: "Movie not found" } });
  sendJson(res, 200, { data: item });
}

export async function createMovie(req, res) {
  const body = await parseJsonBody(req);
  if (!body.ok) return sendJson(res, 400, { error: { status: 400, message: body.error } });

  const check = validateMovie(body.data, { partial: false });
  if (!check.valid) {
    return sendJson(res, 400, { error: { status: 400, message: "Validation failed", details: check.errors } });
  }

  const now = new Date().toISOString();
  const record = { id: crypto.randomUUID(), ...check.clean, createdAt: now, updatedAt: now };
  const records = await readAll();
  records.push(record);
  await writeAll(records);

  sendJson(res, 201, { data: record }, { Location: `${META.basePath}/${record.id}` });
}

export async function replaceMovie(req, res, { id }) {
  const records = await readAll();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return sendJson(res, 404, { error: { status: 404, message: "Movie not found" } });

  const body = await parseJsonBody(req);
  if (!body.ok) return sendJson(res, 400, { error: { status: 400, message: body.error } });

  const check = validateMovie(body.data, { partial: false });
  if (!check.valid) {
    return sendJson(res, 400, { error: { status: 400, message: "Validation failed", details: check.errors } });
  }

  const updated = {
    id: records[idx].id,
    ...check.clean,
    createdAt: records[idx].createdAt,
    updatedAt: new Date().toISOString(),
  };
  records[idx] = updated;
  await writeAll(records);
  sendJson(res, 200, { data: updated });
}

export async function patchMovie(req, res, { id }) {
  const records = await readAll();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return sendJson(res, 404, { error: { status: 404, message: "Movie not found" } });

  const body = await parseJsonBody(req);
  if (!body.ok) return sendJson(res, 400, { error: { status: 400, message: body.error } });

  const check = validateMovie(body.data, { partial: true });
  if (!check.valid) {
    return sendJson(res, 400, { error: { status: 400, message: "Validation failed", details: check.errors } });
  }

  const updated = {
    ...records[idx],
    ...check.clean,
    id: records[idx].id,
    createdAt: records[idx].createdAt,
    updatedAt: new Date().toISOString(),
  };
  records[idx] = updated;
  await writeAll(records);
  sendJson(res, 200, { data: updated });
}

export async function deleteMovie(_req, res, { id }) {
  const records = await readAll();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return sendJson(res, 404, { error: { status: 404, message: "Movie not found" } });

  records.splice(idx, 1);
  await writeAll(records);
  sendNoContent(res);
}