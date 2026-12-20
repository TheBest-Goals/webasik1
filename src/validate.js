const CURRENT_YEAR = new Date().getFullYear();

export function validateMovie(payload, { partial = false } = {}) {
  const errors = [];
  const clean = {};

  const hasTitle = Object.prototype.hasOwnProperty.call(payload, "title");
  const hasGenre = Object.prototype.hasOwnProperty.call(payload, "genre");
  const hasYear = Object.prototype.hasOwnProperty.call(payload, "year");
  const hasRating = Object.prototype.hasOwnProperty.call(payload, "rating");

  if (!partial || hasTitle) {
    if (typeof payload.title !== "string" || payload.title.trim().length === 0) {
      errors.push("title is required and must be a non-empty string");
    } else {
      clean.title = payload.title.trim();
    }
  }

  if (!partial || hasGenre) {
    if (typeof payload.genre !== "string" || payload.genre.trim().length === 0) {
      errors.push("genre is required and must be a non-empty string");
    } else {
      clean.genre = payload.genre.trim();
    }
  }

  if (!partial || hasYear) {
    if (
      typeof payload.year !== "number" ||
      !Number.isInteger(payload.year) ||
      payload.year < 1888 ||
      payload.year > CURRENT_YEAR
    ) {
      errors.push(`year must be an integer between 1888 and ${CURRENT_YEAR}`);
    } else {
      clean.year = payload.year;
    }
  }

  if (!partial || hasRating) {
    if (
      typeof payload.rating !== "number" ||
      Number.isNaN(payload.rating) ||
      !Number.isFinite(payload.rating) ||
      payload.rating < 0 ||
      payload.rating > 10
    ) {
      errors.push("rating must be a number between 0 and 10");
    } else {
      clean.rating = payload.rating;
    }
  }

  return { valid: errors.length === 0, errors, clean };
}