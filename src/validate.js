const ALLOWED_STATUSES = new Set(["todo", "in-progress", "done"]);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidCalendarDate(value) {
  if (typeof value !== "string" || !DATE_RE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function validateTask(payload, { partial = false } = {}) {
  const errors = [];
  const clean = {};

  const hasTitle = Object.prototype.hasOwnProperty.call(payload, "title");
  const hasDesc = Object.prototype.hasOwnProperty.call(payload, "description");
  const hasStatus = Object.prototype.hasOwnProperty.call(payload, "status");
  const hasDueDate = Object.prototype.hasOwnProperty.call(payload, "dueDate");

  if (!partial || hasTitle) {
    if (typeof payload.title !== "string" || payload.title.trim().length < 1 || payload.title.trim().length > 100) {
      errors.push("title is required and must be a string of 1-100 chars");
    } else {
      clean.title = payload.title.trim();
    }
  }

  if (!partial || hasDesc) {
    if (!(payload.description === undefined && partial)) {
      if (typeof payload.description !== "string") errors.push("description must be a string");
      else clean.description = payload.description;
    }
  } else {
    clean.description = "";
  }

  if (!partial || hasStatus) {
    if (typeof payload.status !== "string" || !ALLOWED_STATUSES.has(payload.status)) {
      errors.push("status must be one of: todo, in-progress, done");
    } else {
      clean.status = payload.status;
    }
  }

  if (!partial || hasDueDate) {
    if (!isValidCalendarDate(payload.dueDate)) {
      errors.push("dueDate must be a valid date in YYYY-MM-DD format");
    } else {
      clean.dueDate = payload.dueDate;
    }
  }

  return { valid: errors.length === 0, errors, clean };
}
