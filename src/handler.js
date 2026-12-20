import crypto from "node:crypto";
import { readAll, writeAll } from "./storage.js";
import { parseJsonBody, sendJson, sendNoContent } from "./utils.js";
import { validateTask } from "./validate.js";

const META = {
  fullName: "Yerassyl Sagimgaliyev",
  group: "SE-2533",
  variant: 0,
  resource: "tasks",
  basePath: "/api/tasks",
  filterBy: "status",
  endpoints: [
    "GET /",
    "GET /api/tasks",
    "GET /api/tasks/:id",
    "POST /api/tasks",
    "PUT /api/tasks/:id",
    "PATCH /api/tasks/:id",
    "DELETE /api/tasks/:id",
  ],
};

export async function getInfo(_req, res) {
  sendJson(res, 200, META);
}

export async function listTasks(_req, res, { searchParams }) {
  const records = await readAll();
  const statusFilter = searchParams.get("status");

  const filtered = statusFilter
    ? records.filter((r) => String(r.status).toLowerCase() === statusFilter.toLowerCase())
    : records;

  sendJson(res, 200, { count: filtered.length, data: filtered });
}

export async function getTaskById(_req, res, { id }) {
  const records = await readAll();
  const item = records.find((r) => r.id === id);
  if (!item) {
    return sendJson(res, 404, { error: { status: 404, message: "Task not found" } });
  }
  sendJson(res, 200, { data: item });
}

export async function createTask(req, res) {
  const body = await parseJsonBody(req);
  if (!body.ok) {
    return sendJson(res, 400, { error: { status: 400, message: body.error } });
  }

  const check = validateTask(body.data, { partial: false });
  if (!check.valid) {
    return sendJson(res, 400, {
      error: { status: 400, message: "Validation failed", details: check.errors },
    });
  }

  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(),
    ...check.clean,
    createdAt: now,
    updatedAt: now,
  };

  const records = await readAll();
  records.push(record);
  await writeAll(records);

  sendJson(res, 201, { data: record }, { Location: `${META.basePath}/${record.id}` });
}

export async function replaceTask(req, res, { id }) {
  const records = await readAll();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) {
    return sendJson(res, 404, { error: { status: 404, message: "Task not found" } });
  }

  const body = await parseJsonBody(req);
  if (!body.ok) {
    return sendJson(res, 400, { error: { status: 400, message: body.error } });
  }

  const check = validateTask(body.data, { partial: false });
  if (!check.valid) {
    return sendJson(res, 400, {
      error: { status: 400, message: "Validation failed", details: check.errors },
    });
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

export async function patchTask(req, res, { id }) {
  const records = await readAll();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) {
    return sendJson(res, 404, { error: { status: 404, message: "Task not found" } });
  }

  const body = await parseJsonBody(req);
  if (!body.ok) {
    return sendJson(res, 400, { error: { status: 400, message: body.error } });
  }

  const check = validateTask(body.data, { partial: true });
  if (!check.valid) {
    return sendJson(res, 400, {
      error: { status: 400, message: "Validation failed", details: check.errors },
    });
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

export async function deleteTask(_req, res, { id }) {
  const records = await readAll();
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) {
    return sendJson(res, 404, { error: { status: 404, message: "Task not found" } });
  }

  records.splice(idx, 1);
  await writeAll(records);
  sendNoContent(res);
}